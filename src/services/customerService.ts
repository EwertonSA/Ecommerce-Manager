import { Customer } from "../models"
import { CustomersCreationAttributes } from "../models/Customers"

export const customerService={
getCustomer:async()=>{
const customer=await Customer.findAll()
return customer
},
findByEmail:async(email:string)=>{
const customer= await Customer.findOne({where:{email}})
return customer
},
create:async(attributes:CustomersCreationAttributes)=>{
const customer=await Customer.create(attributes)
return customer
}
}