const { User, Store, Rating } = require('../models');
const { Op, fn, col } = require('sequelize');
const { validateName, validateAddress, validateEmail, validatePassword } = require('../utils/validators');

const normalizeSortOrder = (value = 'ASC') => (String(value).toUpperCase() === 'DESC' ? 'DESC' : 'ASC');

const pickSortField = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);

exports.getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    // Get average ratings per store
    const storeRatings = await Rating.findAll({
      attributes: [
        'store_id',
        [require('sequelize').fn('AVG', require('sequelize').col('rating')), 'average_rating'],
        [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'rating_count'],
      ],
      group: ['store_id'],
    });

    res.json({
      totalUsers,
      totalStores,
      totalRatings,
      storeRatings,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch dashboard data', error: error.message });
  }
};

exports.addUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    // Validations
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    if (!validateName(name)) {
      return res.status(400).json({ message: 'Name must be 20-60 characters' });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    if (!validatePassword(password)) {
      return res.status(400).json({
        message: 'Password must be 8-16 characters with 1 uppercase and 1 special character',
      });
    }

    if (!validateAddress(address)) {
      return res.status(400).json({ message: 'Address must be max 400 characters' });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      address,
      role: role || 'user',
    });

    res.status(201).json({
      message: 'User added successfully',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add user', error: error.message });
  }
};

exports.addStore = async (req, res) => {
  try {
    const { name, address, owner_id } = req.body;

    if (!validateName(name) || !validateAddress(address) || !owner_id) {
      return res.status(400).json({ message: 'Invalid store data' });
    }

    // Check if owner exists and is a store owner
    const owner = await User.findByPk(owner_id);
    if (!owner || owner.role !== 'store_owner') {
      return res.status(400).json({ message: 'Invalid owner' });
    }

    const store = await Store.create({
      name,
      address,
      owner_id,
    });

    res.status(201).json({
      message: 'Store added successfully',
      store,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add store', error: error.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const { search, role, sortBy = 'createdAt', sortOrder = 'DESC' } = req.query;
    const where = {};

    const allowedSortFields = ['name', 'email', 'address', 'role', 'createdAt'];
    const safeSortBy = pickSortField(sortBy, allowedSortFields, 'createdAt');
    const safeSortOrder = normalizeSortOrder(sortOrder);

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { address: { [Op.like]: `%${search}%` } },
      ];
    }

    if (role) {
      where.role = role;
    } else {
      where.role = { [Op.in]: ['admin', 'user'] };
    }

    const users = await User.findAll({
      where,
      attributes: { exclude: ['password'] },
      order: [[safeSortBy, safeSortOrder]],
    });

    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch users', error: error.message });
  }
};

exports.getStores = async (req, res) => {
  try {
    const { search, sortBy = 'createdAt', sortOrder = 'DESC' } = req.query;
    const where = {};

    const allowedSortFields = ['name', 'address', 'createdAt'];
    const safeSortBy = pickSortField(sortBy, allowedSortFields, 'createdAt');
    const safeSortOrder = normalizeSortOrder(sortOrder);

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { address: { [Op.like]: `%${search}%` } },
        { '$owner.email$': { [Op.like]: `%${search}%` } },
      ];
    }

    const stores = await Store.findAll({
      where,
      include: [{ model: User, as: 'owner', attributes: ['id', 'name', 'email'] }],
      order: [[safeSortBy, safeSortOrder]],
    });

    const storesWithRatings = await Promise.all(
      stores.map(async (store) => {
        const [ratingSummary] = await Rating.findAll({
          attributes: [
            [fn('AVG', col('rating')), 'average_rating'],
            [fn('COUNT', col('id')), 'rating_count'],
          ],
          where: { store_id: store.id },
          raw: true,
        });

        return {
          ...store.toJSON(),
          average_rating: ratingSummary?.average_rating
            ? Number(ratingSummary.average_rating).toFixed(1)
            : '0.0',
          rating_count: Number(ratingSummary?.rating_count || 0),
        };
      })
    );

    res.json({ stores: storesWithRatings });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch stores', error: error.message });
  }
};

exports.getStoreRatings = async (req, res) => {
  try {
    const { search, sortBy = 'createdAt', sortOrder = 'DESC' } = req.query;
    const where = {};

    const allowedSortFields = ['createdAt', 'rating'];
    const safeSortBy = pickSortField(sortBy, allowedSortFields, 'createdAt');
    const safeSortOrder = normalizeSortOrder(sortOrder);

    if (search) {
      where[Op.or] = [
        { '$store.name$': { [Op.like]: `%${search}%` } },
        { '$store.address$': { [Op.like]: `%${search}%` } },
        { '$user.name$': { [Op.like]: `%${search}%` } },
        { '$user.email$': { [Op.like]: `%${search}%` } },
      ];
    }

    const ratings = await Rating.findAll({
      where,
      include: [
        { model: Store, as: 'store', attributes: ['id', 'name', 'address'] },
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
      ],
      order: [[safeSortBy, safeSortOrder]],
    });

    res.json({ ratings });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch ratings', error: error.message });
  }
};

exports.getUserDetails = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findByPk(userId, {
      attributes: { exclude: ['password'] },
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.role !== 'store_owner') {
      return res.json({ user });
    }

    const ownedStores = await Store.findAll({ where: { owner_id: userId } });
    const storeIds = ownedStores.map((store) => store.id);

    let totalRatings = 0;
    let averageRating = 0;

    if (storeIds.length > 0) {
      const [ratingSummary] = await Rating.findAll({
        attributes: [
          [fn('AVG', col('rating')), 'average_rating'],
          [fn('COUNT', col('id')), 'rating_count'],
        ],
        where: { store_id: { [Op.in]: storeIds } },
        raw: true,
      });

      totalRatings = Number(ratingSummary?.rating_count || 0);
      averageRating = Number(ratingSummary?.average_rating || 0);
    }

    res.json({
      user,
      storeOwnerStats: {
        totalStores: ownedStores.length,
        totalRatings,
        averageRating: Number.isNaN(averageRating) ? 0 : Number(averageRating.toFixed(1)),
      },
      stores: ownedStores,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch user details', error: error.message });
  }
};
