const express = require('express');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const {
  contactController, courtController, taskController, todoController,
  leaveController, hrController, oppositeLawyerController,
  lobbyingController, hearingController
} = require('../controllers/genericControllers');

// Contacts
const contactRouter = express.Router();
contactRouter.use(protect);
contactRouter.get('/', contactController.getAll);
contactRouter.get('/:id', contactController.getOne);
contactRouter.post('/', contactController.create);
contactRouter.put('/:id', contactController.update);
contactRouter.delete('/:id', contactController.remove);

// Courts
const courtRouter = express.Router();
courtRouter.use(protect);
courtRouter.get('/', courtController.getAll);
courtRouter.get('/:id', courtController.getOne);
courtRouter.post('/', courtController.create);
courtRouter.put('/:id', courtController.update);
courtRouter.delete('/:id', adminOnly, courtController.remove);

// Tasks
const taskRouter = express.Router();
taskRouter.use(protect);
taskRouter.get('/', taskController.getAll);
taskRouter.get('/:id', taskController.getOne);
taskRouter.post('/', taskController.create);
taskRouter.put('/:id', taskController.update);
taskRouter.delete('/:id', taskController.remove);

// Todos
const todoRouter = express.Router();
todoRouter.use(protect);
todoRouter.get('/', todoController.getAll);
todoRouter.post('/', todoController.create);
todoRouter.put('/:id/toggle', todoController.toggle);
todoRouter.delete('/:id', todoController.remove);

// Leaves
const leaveRouter = express.Router();
leaveRouter.use(protect);
leaveRouter.get('/', leaveController.getAll);
leaveRouter.get('/:id', leaveController.getOne);
leaveRouter.post('/', leaveController.create);
leaveRouter.put('/:id/status', adminOnly, leaveController.updateStatus);
leaveRouter.delete('/:id', leaveController.remove);

// Human Resources
const hrRouter = express.Router();
hrRouter.use(protect);
hrRouter.get('/', hrController.getAll);
hrRouter.get('/:id', hrController.getOne);
hrRouter.put('/:id', adminOnly, hrController.update);
hrRouter.delete('/:id', adminOnly, hrController.remove);

// Opposite Lawyers
const oppLawyerRouter = express.Router();
oppLawyerRouter.use(protect);
oppLawyerRouter.get('/', oppositeLawyerController.getAll);
oppLawyerRouter.get('/:id', oppositeLawyerController.getOne);
oppLawyerRouter.post('/', oppositeLawyerController.create);
oppLawyerRouter.put('/:id', oppositeLawyerController.update);
oppLawyerRouter.delete('/:id', oppositeLawyerController.remove);

// Lobbying List
const lobbyingRouter = express.Router();
lobbyingRouter.use(protect);
lobbyingRouter.get('/', lobbyingController.getAll);
lobbyingRouter.get('/:id', lobbyingController.getOne);
lobbyingRouter.post('/', lobbyingController.create);
lobbyingRouter.put('/:id', lobbyingController.update);
lobbyingRouter.delete('/:id', lobbyingController.remove);

// Hearing Dates (Put Up Date List)
const hearingRouter = express.Router();
hearingRouter.use(protect);
hearingRouter.get('/', hearingController.getAll);
hearingRouter.get('/:id', hearingController.getOne);
hearingRouter.post('/', hearingController.create);
hearingRouter.put('/:id', hearingController.update);
hearingRouter.delete('/:id', hearingController.remove);

module.exports = {
  contactRouter, courtRouter, taskRouter, todoRouter,
  leaveRouter, hrRouter, oppLawyerRouter, lobbyingRouter, hearingRouter
};
