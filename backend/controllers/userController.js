const { Store, Rating, User } = require('../models');
const { Op } = require('sequelize');

const normalizeSortOrder = (value = 'ASC') => (String(value).toUpperCase() === 'DESC' ? 'DESC' : 'ASC');

const pickSortField = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);

exports.getAllStores = async (req, res) => {
  try {
    const { search, sortBy = 'name', sortOrder = 'ASC' } = req.query;
    const where = {};
    const safeSortBy = pickSortField(sortBy, ['name', 'address', 'createdAt'], 'name');
    const safeSortOrder = normalizeSortOrder(sortOrder);

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { address: { [Op.like]: `%${search}%` } },
      ];
    }

    const stores = await Store.findAll({
      where,
      include: [{ model: User, as: 'owner', attributes: ['id', 'name'] }],
      order: [[safeSortBy, safeSortOrder]],
    });

    const currentUserRatings = await Rating.findAll({
      where: { user_id: req.user.userId },
      attributes: ['store_id', 'rating', 'review'],
      raw: true,
    });

    const userRatingMap = currentUserRatings.reduce((acc, item) => {
      acc[item.store_id] = item;
      return acc;
    }, {});

    // Get average ratings for each store
    const storesWithRatings = await Promise.all(
      stores.map(async (store) => {
        const ratings = await Rating.findAll({ where: { store_id: store.id } });
        const avgRating = ratings.length > 0
          ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)
          : 0;

        return {
          ...store.toJSON(),
          avgRating,
          totalRatings: ratings.length,
          userSubmittedRating: userRatingMap[store.id]?.rating || null,
          userSubmittedReview: userRatingMap[store.id]?.review || null,
        };
      })
    );

    res.json({ stores: storesWithRatings });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch stores', error: error.message });
  }
};

exports.submitRating = async (req, res) => {
  try {
    const { store_id, rating, review } = req.body;
    const user_id = req.user.userId;

    if (!store_id || !rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Invalid rating data' });
    }

    // Check if store exists
    const store = await Store.findByPk(store_id);
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    // Check for existing rating
    let ratingRecord = await Rating.findOne({
      where: { user_id, store_id },
    });

    if (ratingRecord) {
      // Update existing rating
      ratingRecord.rating = rating;
      ratingRecord.review = review;
      await ratingRecord.save();
      return res.json({ message: 'Rating updated successfully', rating: ratingRecord });
    }

    // Create new rating
    ratingRecord = await Rating.create({
      user_id,
      store_id,
      rating,
      review,
    });

    res.status(201).json({
      message: 'Rating submitted successfully',
      rating: ratingRecord,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to submit rating', error: error.message });
  }
};

exports.getStoreDetails = async (req, res) => {
  try {
    const { storeId } = req.params;

    const store = await Store.findByPk(storeId, {
      include: [{ model: User, as: 'owner', attributes: ['id', 'name'] }],
    });

    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    const ratings = await Rating.findAll({
      where: { store_id: storeId },
      include: [{ model: User, as: 'user', attributes: ['id', 'name'] }],
      order: [['createdAt', 'DESC']],
    });

    const avgRating = ratings.length > 0
      ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)
      : 0;

    // Get current user's rating
    const userRating = await Rating.findOne({
      where: {
        store_id: storeId,
        user_id: req.user.userId,
      },
    });

    res.json({
      store,
      ratings,
      avgRating,
      userRating,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch store details', error: error.message });
  }
};
