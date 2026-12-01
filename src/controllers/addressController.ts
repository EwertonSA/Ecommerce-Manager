import { Request, Response } from "express";
import { AddressService } from "../services/AddressService";

export const AddressController={
index:async(req:Request,res:Response)=>{
try {
 const address= await AddressService.getAddresses()
res.json(address)       
} catch (error) {
if(error instanceof Error) return res.status(400).json({message:error.message}) 
}
},
show:async(req:Request,res:Response)=>{
const {id}=req.params
const addressId=Number(id)
try {
const address= await AddressService.findById(addressId)
res.json(address)
} catch (error) {
if(error instanceof Error) return res.status(400).json({message:error.message})     
}
},
create:async(req:Request,res:Response)=>{
const {id}=req.params
const {customerId,street,number,neighborhood,complement, state,city,country,zipCode,isDefault}=req.body
try {
const address= await AddressService.createAddress(
{customerId,street,number,complement,neighborhood,state,city,country,zipCode,isDefault})
res.status(201).json(address)
} catch (error) {
if(error instanceof Error) return res.status(400).json({message:error.message})  
}
}
}