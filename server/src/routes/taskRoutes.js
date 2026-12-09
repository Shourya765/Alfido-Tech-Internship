const router = require('express').Router();
const protect = require('../middleware/auth');
const c = require('../controllers/taskController');

router.use(protect);
router.route('/').get(c.getTasks).post(c.createTask);
router.route('/:id').get(c.getTask).put(c.updateTask).patch(c.updateTask).delete(c.deleteTask);

module.exports = router;
