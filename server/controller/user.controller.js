import User from "../models/User.model.js";

const getcurrentUser = async (req, res) => {
    try {
        const userId = req.userId;
        const user = await User.findById(userId).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ user });
    } catch (error) {
        console.error("Error fetching current user:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

const getUser = (req, res) => getcurrentUser(req, res);

const updateUser = async (req, res) => {
    try {
        const userId = req.userId;
        const allowedFields = ["username", "firstName", "lastName", "email"];
        const updates = {};
        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            updates,
            { new: true, runValidators: true }
        ).select("-password");
        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ message: "User updated successfully", user: updatedUser });
    } catch (error) {
        if (error.code === 11000) {
            const duplicateField = Object.keys(error.keyPattern || {})[0] || "Field";
            return res.status(400).json({ message: `${duplicateField} already exists` });
        }
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        console.error("Error updating user:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

const getSuggestedUsers = async (req, res) => {
    try {
        const currentUser = await User.findById(req.userId).select("connections");
        if (!currentUser) {
            return res.status(404).json({ message: "User not found" });
        }

        const excludedIds = [req.userId, ...(currentUser.connections || [])];
        const users = await User.find({ _id: { $nin: excludedIds } })
            .select("firstName lastName username headline coverImage location")
            .limit(5);

        return res.status(200).json({ users });
    } catch (error) {
        console.error("Error fetching suggested users:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

const toggleConnection = async (req, res) => {
    try {
        const targetId = req.params.id;
        if (targetId === req.userId.toString()) {
            return res.status(400).json({ message: "Cannot connect with yourself" });
        }

        const [currentUser, targetUser] = await Promise.all([
            User.findById(req.userId),
            User.findById(targetId),
        ]);

        if (!currentUser || !targetUser) {
            return res.status(404).json({ message: "User not found" });
        }

        const isConnected = currentUser.connections.some(
            (id) => id.toString() === targetId
        );

        if (isConnected) {
            currentUser.connections = currentUser.connections.filter(
                (id) => id.toString() !== targetId
            );
            targetUser.connections = targetUser.connections.filter(
                (id) => id.toString() !== req.userId.toString()
            );
        } else {
            currentUser.connections.push(targetId);
            targetUser.connections.push(req.userId);
        }

        await Promise.all([currentUser.save(), targetUser.save()]);

        return res.status(200).json({
            isConnected: !isConnected,
            connections: currentUser.connections,
        });
    } catch (error) {
        console.error("Error toggling connection:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export { getcurrentUser, getUser, updateUser, getSuggestedUsers, toggleConnection };