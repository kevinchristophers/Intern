const checkRole = (req, res, next) => {
    const role = req.body.role;
    if (role != "admin") {
        return res.status(404).json({
            message: "Only admin can perform"
        });
    }
    next();
}
export default checkRole;