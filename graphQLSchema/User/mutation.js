const userTypes = require('./schema')
const register = {
    type: userTypes.NewAccountData,
    args: {
        registerInput: { type: userTypes.RegisterInput },
    }
}

const updateUser = {
    type: userTypes.User,
    args: {
        updateData: { type: userTypes.UpdateData },
    }
}



module.exports = {
    register,
    updateUser
}