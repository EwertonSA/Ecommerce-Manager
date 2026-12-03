import { Request, Response } from "express";
import { AddressService } from "../services/AddressService";
import { authenticatedRequest } from "../middlewares/auth";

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
const {street,number,neighborhood,complement, state,city,country,zipCode,isDefault}=req.body
const customerId=(req as any).customer?.id 
console.log(customerId)
if(!customerId){
return res.status(401).json({message:"Usuário não identificado por token"})}
try {
const address= await AddressService.createAddress(
{customerId,street,number,complement,neighborhood,state,city,country,zipCode,isDefault})
res.status(201).json(address)
} catch (error) {
if(error instanceof Error) return res.status(400).json({message:error.message})  
}
return res.status(500).json({ message: 'Erro interno no servidor' })
},
update:async(req:authenticatedRequest,res:Response)=>{
const id=Number(req.params.id)
const customerId=req.customer!.id
const {street,number,complement,neighborhood,city,state,zipCode,country,isDefault}=req.body
try {
const response=await AddressService.update(id,{customerId,street,number,complement,neighborhood,city,state,zipCode,country,isDefault})
return res.status(200).json(response)
} catch (error) {
if(error instanceof Error) return res.status(400).json({message:error.message}) 
}
}
}