import { Request, Response } from "express";
import { customerService } from "../services/customerService";
import { error } from "node:console";
import { jwtService } from "../services/jwtService";

export const customerController={
register:async(req:Request,res:Response)=>{
const {name,email,password,phone,role}=req.body
try {
const customerExists= await customerService.findByEmail(email)
if(customerExists)throw new Error('Email já cadastrado')
const customer=await customerService.create({name,email,password, phone,role})
return res.status(201).json(customer)
} catch (error) {
if(error instanceof Error)return res.status(400).json({message:error.message})
}
},
login:async(req:Request,res:Response)=>{
const {email,password,role}=req.body
try {
const customer=await customerService.findByEmail(email)
if(!customer)return res.status(404).json({message:'Usuário não identificado'})
customer.checkPassword(password,async(error,isSame)=>{
if(error)return res.status(400).json({message:error.message})
if(!isSame)return res.status(401).json({message:"Senha inválida"})
const payload={customerId:customer.id,name:customer.name,email:customer.email}
console.log('payload',payload)
const token=await jwtService.signToken(payload,'1d')
const test= res.json({authenticated:true,...payload,token})

return test
})
} catch (error) {
if(error instanceof Error)return res.status(400).json({message:error.message})
}
}
}