import type {
    Request,
    Response,
    NextFunction,

} from 'express';

export function errorHandler(
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction
){
    console.error(error);

    if ( res.headersSent){
        return next(error);
    }

    if ( 
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2025'
        ){
            return res.status(404).json({
                message: 'Resource not found'
            })
        }

        if (
            typeof error === 'object' && 
            error !== null && 
            'code' in error && 
            error.code === 'P2002'
        ) {
            return res.status(409).json({
                message: 'A record with this unique value already exists'
            })
        }

        return res.status(500).json({
            message: 'Internal server error'
        })

}