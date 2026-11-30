import { where } from "sequelize"
import { Address } from "../models"
import { AddressCreationAttributes } from "../models/Address"
export const AddressService={
getAddresses:async()=>{
const address= await Address.findAll()
return address
},
findById:async(id:number)=>{
const address=await Address.findByPk(id)
return address
},
createAddress:async(value:AddressCreationAttributes)=>{
const address=await Address.create(value)
return address
},
update:async(id:string,value:AddressCreationAttributes)=>{
const [rows,updated]= await Address.update(value,{where:{id}, returning:true})
return updated[0]
}
}