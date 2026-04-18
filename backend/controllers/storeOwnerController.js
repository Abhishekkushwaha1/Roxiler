const { Store, Rating, User } = require('../models');

const normalizeSortOrder = (value = 'ASC') => (String(value).toUpperCase() === 'DESC' ? 'DESC' : 'ASC');

const pickSortField = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);

exports.getMyStores = async (req, res) => {
  try {
    const owner_id = req.user.userId;
    const { sortBy = 'name', sortOrder = 'ASC' } = req.query;
    const safeSortBy = pickSortField(sortBy, ['name', 'address', 'createdAt'], 'name');
    const safeSortOrder = normalizeSortOrder(sortOrder);

    const stores = await Store.findAll({
      where: { owner_id },
      order: [[safeSortBy, safeSortOrder]],
    });

    // Get ratings for each store
    const storesWithRatings = await Promise.all(
      stores.map(async (store) => {
        const ratings = await Rating.findAll({
          where: { store_id: store.id },
          include: [{ model: User, as: 'user', attributes: ['id', 'name', 'email'] }],
          order: [['createdAt', 'DESC']],
        });

        const avgRating = ratings.length > 0
          ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)
          : 0;

        return {
          ...store.toJSON(),
          ratings,
          avgRating,
          totalRatings: ratings.length,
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
    const { storeId } = req.params;
    const owner_id = req.user.userId;
    const { sortBy = 'rating', sortOrder = 'DESC' } = req.query;
    const safeSortBy = pickSortField(sortBy, ['rating', 'createdAt'], 'rating');
    const safeSortOrder = normalizeSortOrder(sortOrder);

    // Verify ownership
    const store = await Store.findOne({
      where: { id: storeId, owner_id },
    });

    if (!store) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const ratings = await Rating.findAll({
      where: { store_id: storeId },
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
      ],
      order: [[safeSortBy, safeSortOrder], ['createdAt', 'DESC']],
    });

    const avgRating = ratings.length > 0
      ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)
      : 0;

    res.json({
      store,
      ratings,
      avgRating,
      totalRatings: ratings.length,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch ratings', error: error.message });
  }
};
