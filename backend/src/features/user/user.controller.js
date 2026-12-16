const userController = {
/**
 * @path /api/user
 * @des edit the existing user data
 * @access  private
 */
    edit: (_req, res) => {
        res.send("Edit user");
    },

    /**
     * @path /api/user
     * @des delete user data
     * @access private
     * 
     */
    
    delete: (_req, res) => {
        res.send("Delete user");
    }
}

export default userController;