'use strict';

/** @type {import('sequelize-cli').Migration} */
export default{
async up (queryInterface, Sequelize) {
await queryInterface.createTable('customers',{
id:{allowNull:false,autoIncrement:true,primaryKey:true,type:Sequelize.DataTypes.INTEGER},
name:{allowNull:false,type:Sequelize.DataTypes.STRING},
email:{allowNull:false,unique:true,type:Sequelize.DataTypes.STRING},
password:{allowNull:false,type:Sequelize.DataTypes.STRING},
phone:{allowNull:false,type:Sequelize.DataTypes.STRING},
role:{allowNull:false,type:Sequelize.DataTypes.STRING},
created_at:{allowNull:false,type:Sequelize.DataTypes.DATE},
updated_at:{allowNull:false,type:Sequelize.DataTypes.DATE}

})
},

  async down (queryInterface, Sequelize) {
await queryInterface.dropTable('customers')
  }
};
