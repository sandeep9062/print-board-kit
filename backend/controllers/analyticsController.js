import db from "../config/db.js";

const analyticsController = {
  // Get Dashboard Stats
  getDashboardStats: async (req, res, next) => {
    try {
      // Active kits (assuming all kits are active for now)
      const activeKitsQuery = `
        SELECT COUNT(*) as active_kits FROM categories;
      `;

      const kitsResult = await db.query(activeKitsQuery);

      // Mock data since orders table doesn't exist yet
      const stats = {
        totalRevenue: 0,
        ordersToday: 0,
        activeKits: parseInt(kitsResult.rows[0].active_kits),
        totalCustomers: 0
      };

      res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  },

  // Get Analytics Data
  getAnalytics: async (req, res, next) => {
    try {
      // Get categories for kit sales data
      const categoriesQuery = `
        SELECT name, 0 as sales FROM categories ORDER BY name;
      `;

      const categoriesResult = await db.query(categoriesQuery);

      // Mock data since orders table doesn't exist yet
      const revenueByMonth = [
        { month: 'Jan', revenue: 0 },
        { month: 'Feb', revenue: 0 },
        { month: 'Mar', revenue: 0 },
        { month: 'Apr', revenue: 0 },
        { month: 'May', revenue: 0 },
        { month: 'Jun', revenue: 0 },
      ];

      const paymentMethods = [
        { method: 'Stripe', count: 0, percentage: 0 },
        { method: 'UPI', count: 0, percentage: 0 },
      ];

      const kitSales = categoriesResult.rows.map(row => ({
        name: row.name,
        sales: parseInt(row.sales)
      }));

      const sizeDemand = [
        { size: 'S', views: 0, selections: 0 },
        { size: 'M', views: 0, selections: 0 },
        { size: 'L', views: 0, selections: 0 },
        { size: 'XL', views: 0, selections: 0 },
      ];

      const analyticsData = {
        kitSales,
        sizeDemand,
        revenueByMonth,
        paymentMethods,
      };

      res.status(200).json(analyticsData);
    } catch (error) {
      next(error);
    }
  }
};

export default analyticsController;
