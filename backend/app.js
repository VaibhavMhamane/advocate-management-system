require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { sequelize } = require('./src/models/index');

// Routes
const authRoutes = require('./src/routes/auth');
const dashboardRoutes = require('./src/routes/dashboard');
const clientRoutes = require('./src/routes/clients');
const caseRoutes = require('./src/routes/cases');
const appointmentRoutes = require('./src/routes/appointments');
const {
  contactRouter, courtRouter, taskRouter, todoRouter,
  leaveRouter, hrRouter, oppLawyerRouter, lobbyingRouter, hearingRouter
} = require('./src/routes/allRoutes');

const app = express();

// Middleware
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/cases', caseRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/contacts', contactRouter);
app.use('/api/courts', courtRouter);
app.use('/api/tasks', taskRouter);
app.use('/api/todos', todoRouter);
app.use('/api/leaves', leaveRouter);
app.use('/api/hr', hrRouter);
app.use('/api/opposite-lawyers', oppLawyerRouter);
app.use('/api/lobbying', lobbyingRouter);
app.use('/api/hearings', hearingRouter);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', time: new Date() }));

// 404 handler
app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error.', error: err.message });
});

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL connected successfully.');
    await sequelize.sync({ alter: false }); // Use schema.sql for initial setup

    // Seed default admin if not exists
    const { User, Court } = require('./src/models/index');
    const adminExists = await User.findOne({ where: { email: 'admin@advocate.com' } });
    if (!adminExists) {
      console.log('🌱 Seeding default administrator...');
      await User.create({
        name: 'Admin User',
        email: 'admin@advocate.com',
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
        role: 'admin',
        phone: '9999999999',
        is_active: true
      });
      console.log('🌱 Default administrator seeded successfully.');
    }

    const courtCount = await Court.count();
    if (courtCount === 0) {
      console.log('🌱 Seeding default courts...');
      await Court.bulkCreate([
        { name: 'District Court', location: 'Civil Lines', bench: 'Main', district: 'Delhi', state: 'Delhi' },
        { name: 'High Court', location: 'Sansad Marg', bench: 'Main', district: 'Delhi', state: 'Delhi' },
        { name: 'Supreme Court of India', location: 'Tilak Marg', bench: 'Main', district: 'Delhi', state: 'Delhi' },
        { name: 'Sessions Court', location: 'City Centre', bench: 'Main', district: 'Mumbai', state: 'Maharashtra' },
        { name: 'Family Court', location: 'Bandra', bench: 'Main', district: 'Mumbai', state: 'Maharashtra' }
      ]);
      console.log('🌱 Default courts seeded successfully.');
    }

    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

start();
