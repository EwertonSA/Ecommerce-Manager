import { DataTypes, Model, ModelStatic, Optional } from "sequelize"
import { sequelize } from "../database"
import bcrypt from 'bcrypt'
export interface CustomerAttributes{
id:number
name:string
email:string
password:string
phone:string
role:'user'
}
export interface CustomersCreationAttributes extends Optional<CustomerAttributes,'id'>{}
export interface CustomerInstance extends Model<CustomerAttributes,CustomersCreationAttributes>,CustomerAttributes{
checkPassword(password: string, callbackfn: (error: Error | undefined, isSame: boolean) => void):void}
export const Customer=sequelize.define<CustomerInstance,CustomerAttributes>('Customer',{
id:{allowNull:false,autoIncrement:true,primaryKey:true,type:DataTypes.INTEGER},
name:{allowNull:false,type:DataTypes.STRING},
email:{allowNull:false,unique:true,type:DataTypes.STRING},
password:{allowNull:false,type:DataTypes.STRING},
phone:{allowNull:false,type:DataTypes.STRING},
role:{allowNull:false,type:DataTypes.STRING,defaultValue:'user',validate:{isIn:[['user']]}}
},{
hooks:{
beforeSave:async(customer)=>{if(customer.isNewRecord||customer.changed('password')){
customer.password=await bcrypt.hash(customer.password.toString(),10)
}}}
})as ModelStatic<CustomerInstance>&{prototype:CustomerInstance&CustomerInstance}
Customer.prototype.checkPassword=function(this:CustomerInstance,password:string, callbackfn:(error:Error|undefined,isSame:boolean)=>void){
bcrypt.compare(password,this.password,(error,isSame)=>{
if(error){
callbackfn(error,false)
}else{
callbackfn(undefined,isSame)
}
})
}