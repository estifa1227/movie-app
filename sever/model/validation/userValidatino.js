export const userAddValidation  = {
    name:{
        notEmpty:{
            errorMessage:" Name can not be empty"
        },
        isLength:{
            options:{
                min:5,
                max:20
            },
             errorMessage:" Length is should be 5-20"
        }
    },
    email:{
       notEmpty:true 
    }
}