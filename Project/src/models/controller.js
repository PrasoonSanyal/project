import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/user.modules.js";
import {ApiResponse} from "../utils/ApiResponse.js"
import jwt from "jsonwebtoken"

const registerProduct = asyncHandler(async(req,res)=>{

    const {name,description,price,stock} = req.body;
    if(
        [name,description,price,stock].some((field)=>field?.trim()=="")
    ){
        throw new ApiError(400, "All fields are required");
    }   
    //check if product already exists
    const existedProduct = await Product.findOne({name})
    if(existedProduct){
        throw new ApiError(400,"Product with the same name already exists");
    }
    //create product object and save
    const product = await Product.create({
        name,
        description,
        price,
        stock
    })

    return res.status(201).json(
        new ApiResponse(201, product, "Product created successfully")
    )
})
export const getAllProducts = asyncHandler(async(req,res)=>{
    const products = await Product.find();
    return res.status(200).json(
        new ApiResponse(200, products, "Products fetched successfully")
    )
})