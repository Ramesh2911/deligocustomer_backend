import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import {
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

   addAddress,
   getAddress,
   updateAddress
} from '../controllers/addressController.js';

const addressRoutes = express.Router();
addressRoutes.get('/getaddress', getAddress);
addressRoutes.post('/updateaddress', updateAddress);
addressRoutes.post('/addaddress', addAddress);
