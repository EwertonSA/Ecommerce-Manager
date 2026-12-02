import { NextFunction, Request, Response } from "express";
import { jwtService } from "../services/jwtService";
import { error } from "node:console";
import { userService } from "../services/userService";
import { JwtPayload } from "jsonwebtoken";
import { UserInstance } from "../models/Users";
import { customerService } from "../services/customerService";
import { CustomerInstance } from "../models/Customers";
export interface authenticatedRequest extends Request{
user?:UserInstance|null
customer?:CustomerInstance|null
}

export const ensureAuth=(req:authenticatedRequest,res:Response,next:NextFunction)=>{
const authorizationHeader=req.headers.authorization
if(!authorizationHeader)return res.status(401).json({message:"Não Autorizado: Nenhum token encontrado!"})
const token=authorizationHeader.replace(/Bearer /, '')
jwtService.verifyToken(token,async(error,decoded)=>{
if(error||typeof decoded=== undefined||!decoded||typeof decoded ==='string') return res.status(401).json({message:"Não Autorizado: Token Inválido"})
try {
const [user,customer]=await Promise.all([
userService.findByEmail((decoded as JwtPayload).email),
customerService.findByEmail((decoded as JwtPayload).email)
])
req.user=user
req.customer=customer
if(!req.user&&!req.customer){
return res.status(401).json({message:"Não autorizado, usuário não cadastrado"})
}
return next()
} catch (error) {
return res.status(500).json({ message: 'Erro interno ao validar autenticação' })
}
})}