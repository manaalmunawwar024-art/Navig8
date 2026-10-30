import type { Request , Response} from 'express';
import { getAllResourcesService , createResourceService, getAllResourceByIDService,updateResourceService , deletedResourceservice} from '../services/resource.service';
import { RESOURCE_TYPES } from '../types/resource.types';


export async function getAllResourcesController(
    req: Request,
    res: Response

){

        const type = 
              typeof req.query.type === 'string'?
              req.query.type
              : undefined;
        const resource = await getAllResourcesService(type);
                if (!resource) {
            return res.status(404).json({
            message: 'Resource not found',
            });
        }

        return res.status(200).json(resource);
}

export async function getAllResourceByIDController(
    req: Request,
    res: Response
){
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id<=0){
            return res.status(400).json({
                message: 'Invalide resource ID'
            })
        }

        const resource = await getAllResourceByIDService(id);
        if (!resource) {
            return res.status(404).json({
            message: 'Resource not found',
            });
        }

        return res.status(200).json(resource);
        
    } 




export async function createResourceController (
    req:Request,
    res:Response
){
    
        const {name,type,location} = req.body;
        if (
            typeof name !=='string' || !name.trim()||
            typeof type !=='string' || !type.trim()||
            typeof location !== 'string' || !location.trim()   
         ){
            return res.status(400).json({
                message: 'Name, type, and location are required',
            })
        }

        if ( !RESOURCE_TYPES.includes(
            type.trim() as ( typeof RESOURCE_TYPES)[number]
        )){
            return res.status(400).json({
                message: 'Unsupported resource type'
            })
        }
        
        

         const resource = await createResourceService({
            name:name.trim(),
            type:type.trim(),
            location:location.trim()
         })
             return res.status(201).json(resource);
}



export async function updateResourceController(
  req: Request,
  res: Response
) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: 'Invalid resource ID',
    });
  }

  const { name, type, location } = req.body;

  if (
    name === undefined &&
    type === undefined &&
    location === undefined
  ) {
    return res.status(400).json({
      message: 'Provide at least one field to update',
    });
  }

  if (
    (name !== undefined &&
      (typeof name !== 'string' || !name.trim())) ||
    (type !== undefined &&
      (typeof type !== 'string' || !type.trim())) ||
    (location !== undefined &&
      (typeof location !== 'string' || !location.trim()))
  ) {
    return res.status(400).json({
      message: 'Provided fields must be non-empty strings',
    });
  }

  if (
    type !== undefined &&
    !RESOURCE_TYPES.includes(
      type.trim() as (typeof RESOURCE_TYPES)[number]
    )
  ) {
    return res.status(400).json({
      message: 'Unsupported resource type',
    });
  }

  const data = {
    ...(name !== undefined && { name: name.trim() }),
    ...(type !== undefined && { type: type.trim() }),
    ...(location !== undefined && { location: location.trim() }),
  };

  const resource = await updateResourceService(id, data);

  return res.status(200).json(resource);
}




export async function  deletedResourceController(
    req: Request,
    res: Response
){
    
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <=0){
            return res.status(400).json({
                message: 'Invalide resource ID'
            })
        }

        await deletedResourceservice(id);

        return res.status(200).json ({
            message: 'Resource Deleted succesfully'
        })
  

} 