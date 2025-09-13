require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, User } = require('../models');

(async ()=>{
  await sequelize.authenticate();
  const hash = await bcrypt.hash('Admin@1234', parseInt(process.env.BCRYPT_SALT || '10'));
  const [admin, created] = await User.findOrCreate({
    where: { email: 'admin@example.com' },
    defaults: { name:'System Administrator', email:'admin@example.com', password_hash: hash, role:'ADMIN' }
  });
  console.log('Admin ready', admin.id);
  process.exit(0);
})();
