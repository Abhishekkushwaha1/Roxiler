import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [storeOwners, setStoreOwners] = useState([]);
  const [userSortBy, setUserSortBy] = useState('createdAt');
  const [userSortOrder, setUserSortOrder] = useState('DESC');
  const [storeSortBy, setStoreSortBy] = useState('createdAt');
  const [storeSortOrder, setStoreSortOrder] = useState('DESC');
  const [ratingSortBy, setRatingSortBy] = useState('createdAt');
  const [ratingSortOrder, setRatingSortOrder] = useState('DESC');
  const [selectedUserDetails, setSelectedUserDetails] = useState(null);
  const [loadingUserDetails, setLoadingUserDetails] = useState(false);
  const [showAddUserForm, setShowAddUserForm] = useState(false);
  const [showAddStoreForm, setShowAddStoreForm] = useState(false);
  const [newUserData, setNewUserData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'user',
  });
  const [newStoreData, setNewStoreData] = useState({
    name: '',
    address: '',
    owner_id: '',
  });

  useEffect(() => {
    if (activeTab === 'dashboard') {
      fetchDashboard();
    } else if (activeTab === 'users') {
      fetchUsers();
    } else if (activeTab === 'stores') {
      fetchStores();
    } else if (activeTab === 'ratings') {
      fetchRatings();
    }
  }, [
    activeTab,
    searchQuery,
    filterRole,
    userSortBy,
    userSortOrder,
    storeSortBy,
    storeSortOrder,
    ratingSortBy,
    ratingSortOrder,
  ]);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getDashboard();
      setDashboardData(response.data);
    } catch (err) {
      setError('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getUsers({
        search: searchQuery,
        role: filterRole,
        sortBy: userSortBy,
        sortOrder: userSortOrder,
      });
      setUsers(response.data.users);
    } catch (err) {
      setError('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const fetchStores = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getStores({
        search: searchQuery,
        sortBy: storeSortBy,
        sortOrder: storeSortOrder,
      });
      setStores(response.data.stores);
    } catch (err) {
      setError('Failed to fetch stores');
    } finally {
      setLoading(false);
    }
  };

  const fetchRatings = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getRatings({
        search: searchQuery,
        sortBy: ratingSortBy,
        sortOrder: ratingSortOrder,
      });
      setRatings(response.data.ratings);
    } catch (err) {
      setError('Failed to fetch ratings');
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.addUser(newUserData);
      setNewUserData({
        name: '',
        email: '',
        password: '',
        address: '',
        role: 'user',
      });
      setShowAddUserForm(false);
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add user');
    }
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.addStore(newStoreData);
      setNewStoreData({
        name: '',
        address: '',
        owner_id: '',
      });
      setShowAddStoreForm(false);
      fetchStores();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add store');
    }
  };

  const fetchStoreOwners = async () => {
    try {
      const response = await adminAPI.getUsers({
        role: 'store_owner',
        sortBy: 'name',
        sortOrder: 'ASC',
      });
      setStoreOwners(response.data.users);
    } catch (err) {
      setError('Failed to fetch store owners');
    }
  };

  const handleToggleAddStoreForm = async () => {
    if (!showAddStoreForm) {
      await fetchStoreOwners();
    }
    setShowAddStoreForm(!showAddStoreForm);
  };

  const handleViewUserDetails = async (userId) => {
    try {
      setLoadingUserDetails(true);
      const response = await adminAPI.getUserDetails(userId);
      setSelectedUserDetails(response.data);
    } catch (err) {
      setError('Failed to fetch user details');
    } finally {
      setLoadingUserDetails(false);
    }
  };

  if (loading && activeTab === 'dashboard' && !dashboardData) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button
          className={`tab-btn ${activeTab === 'stores' ? 'active' : ''}`}
          onClick={() => setActiveTab('stores')}
        >
          Stores
        </button>
        <button
          className={`tab-btn ${activeTab === 'ratings' ? 'active' : ''}`}
          onClick={() => setActiveTab('ratings')}
        >
          Ratings
        </button>
      </div>

      <div className="admin-content">
        {error && <div className="error-message">{error}</div>}

        {activeTab === 'dashboard' && dashboardData && (
          <div className="dashboard-section">
            <h2>Dashboard Overview</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Users</h3>
                <p className="stat-number">{dashboardData.totalUsers}</p>
              </div>
              <div className="stat-card">
                <h3>Total Stores</h3>
                <p className="stat-number">{dashboardData.totalStores}</p>
              </div>
              <div className="stat-card">
                <h3>Total Ratings</h3>
                <p className="stat-number">{dashboardData.totalRatings}</p>
              </div>
            </div>
            <div className="store-ratings-section">
              <h3>Store Ratings Summary</h3>
              <table className="ratings-table">
                <thead>
                  <tr>
                    <th>Store ID</th>
                    <th>Average Rating</th>
                    <th>Total Ratings</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardData.storeRatings?.map((sr) => (
                    <tr key={sr.store_id}>
                      <td>{sr.store_id}</td>
                      <td>{parseFloat(sr.average_rating).toFixed(1)}</td>
                      <td>{sr.rating_count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="users-section">
            <div className="section-header">
              <h2>Manage Users</h2>
              <button
                className="add-btn"
                onClick={() => setShowAddUserForm(!showAddUserForm)}
              >
                {showAddUserForm ? 'Cancel' : 'Add User'}
              </button>
            </div>

            {showAddUserForm && (
              <form className="add-form" onSubmit={handleAddUser}>
                <input
                  type="text"
                  placeholder="Name (20-60 chars)"
                  value={newUserData.name}
                  onChange={(e) =>
                    setNewUserData({ ...newUserData, name: e.target.value })
                  }
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={newUserData.email}
                  onChange={(e) =>
                    setNewUserData({ ...newUserData, email: e.target.value })
                  }
                  required
                />
                <input
                  type="password"
                  placeholder="Password (8-16 chars, 1 uppercase, 1 special)"
                  value={newUserData.password}
                  onChange={(e) =>
                    setNewUserData({ ...newUserData, password: e.target.value })
                  }
                  required
                />
                <textarea
                  placeholder="Address (max 400 chars)"
                  value={newUserData.address}
                  onChange={(e) =>
                    setNewUserData({ ...newUserData, address: e.target.value })
                  }
                />
                <select
                  value={newUserData.role}
                  onChange={(e) =>
                    setNewUserData({ ...newUserData, role: e.target.value })
                  }
                >
                  <option value="user">Normal User</option>
                  <option value="admin">Admin</option>
                  <option value="store_owner">Store Owner</option>
                </select>
                <button type="submit" className="submit-btn">
                  Add User
                </button>
              </form>
            )}

            <div className="filter-section">
              <input
                type="text"
                placeholder="Search by name, email, address..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="filter-select"
              >
                <option value="">All Roles</option>
                <option value="admin">Admin</option>
                <option value="user">Normal User</option>
                <option value="store_owner">Store Owner</option>
              </select>
              <select
                value={userSortBy}
                onChange={(e) => setUserSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="createdAt">Sort: Created Date</option>
                <option value="name">Sort: Name</option>
                <option value="email">Sort: Email</option>
                <option value="address">Sort: Address</option>
                <option value="role">Sort: Role</option>
              </select>
              <select
                value={userSortOrder}
                onChange={(e) => setUserSortOrder(e.target.value)}
                className="filter-select"
              >
                <option value="DESC">Descending</option>
                <option value="ASC">Ascending</option>
              </select>
            </div>

            {loading ? (
              <div className="loading">Loading users...</div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.address || '-'}</td>
                      <td>{user.role}</td>
                      <td>
                        <button
                          className="add-btn"
                          onClick={() => handleViewUserDetails(user.id)}
                          disabled={loadingUserDetails}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'stores' && (
          <div className="stores-section">
            <div className="section-header">
              <h2>Manage Stores</h2>
              <button
                className="add-btn"
                onClick={handleToggleAddStoreForm}
              >
                {showAddStoreForm ? 'Cancel' : 'Add Store'}
              </button>
            </div>

            {showAddStoreForm && (
              <form className="add-form" onSubmit={handleAddStore}>
                <input
                  type="text"
                  placeholder="Store Name (20-60 chars)"
                  value={newStoreData.name}
                  onChange={(e) =>
                    setNewStoreData({ ...newStoreData, name: e.target.value })
                  }
                  required
                />
                <textarea
                  placeholder="Address (max 400 chars)"
                  value={newStoreData.address}
                  onChange={(e) =>
                    setNewStoreData({ ...newStoreData, address: e.target.value })
                  }
                  required
                />
                <select
                  value={newStoreData.owner_id}
                  onChange={(e) =>
                    setNewStoreData({ ...newStoreData, owner_id: e.target.value })
                  }
                  required
                >
                  <option value="">Select Store Owner</option>
                  {storeOwners.map((owner) => (
                      <option key={owner.id} value={owner.id}>
                        {owner.name}
                      </option>
                    ))}
                </select>
                <button type="submit" className="submit-btn">
                  Add Store
                </button>
              </form>
            )}

            <div className="filter-section">
              <input
                type="text"
                placeholder="Search stores..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <select
                value={storeSortBy}
                onChange={(e) => setStoreSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="createdAt">Sort: Created Date</option>
                <option value="name">Sort: Name</option>
                <option value="address">Sort: Address</option>
              </select>
              <select
                value={storeSortOrder}
                onChange={(e) => setStoreSortOrder(e.target.value)}
                className="filter-select"
              >
                <option value="DESC">Descending</option>
                <option value="ASC">Ascending</option>
              </select>
            </div>

            {loading ? (
              <div className="loading">Loading stores...</div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Overall Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {stores.map((store) => (
                    <tr key={store.id}>
                      <td>{store.name}</td>
                      <td>{store.owner?.email || '-'}</td>
                      <td>{store.address}</td>
                      <td>{store.average_rating}/5 ({store.rating_count})</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'ratings' && (
          <div className="ratings-section">
            <h2>View Ratings</h2>
            <div className="filter-section">
              <input
                type="text"
                placeholder="Search by store name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <select
                value={ratingSortBy}
                onChange={(e) => setRatingSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="createdAt">Sort: Created Date</option>
                <option value="rating">Sort: Rating</option>
              </select>
              <select
                value={ratingSortOrder}
                onChange={(e) => setRatingSortOrder(e.target.value)}
                className="filter-select"
              >
                <option value="DESC">Descending</option>
                <option value="ASC">Ascending</option>
              </select>
            </div>

            {loading ? (
              <div className="loading">Loading ratings...</div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Store</th>
                    <th>User</th>
                    <th>Email</th>
                    <th>Rating</th>
                    <th>Review</th>
                  </tr>
                </thead>
                <tbody>
                  {ratings.map((rating) => (
                    <tr key={rating.id}>
                      <td>{rating.store?.name}</td>
                      <td>{rating.user?.name}</td>
                      <td>{rating.user?.email}</td>
                      <td>{rating.rating}/5</td>
                      <td>{rating.review || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {selectedUserDetails && (
          <div className="store-detail-modal">
            <div className="modal-content">
              <button className="close-btn" onClick={() => setSelectedUserDetails(null)}>
                ✕
              </button>
              <h2>User Details</h2>
              <p><strong>Name:</strong> {selectedUserDetails.user?.name}</p>
              <p><strong>Email:</strong> {selectedUserDetails.user?.email}</p>
              <p><strong>Address:</strong> {selectedUserDetails.user?.address || '-'}</p>
              <p><strong>Role:</strong> {selectedUserDetails.user?.role}</p>

              {selectedUserDetails.user?.role === 'store_owner' && selectedUserDetails.storeOwnerStats && (
                <div className="ratings-info">
                  <h3>Store Owner Rating Summary</h3>
                  <p><strong>Total Stores:</strong> {selectedUserDetails.storeOwnerStats.totalStores}</p>
                  <p><strong>Total Ratings:</strong> {selectedUserDetails.storeOwnerStats.totalRatings}</p>
                  <p><strong>Average Rating:</strong> {selectedUserDetails.storeOwnerStats.averageRating}/5</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
