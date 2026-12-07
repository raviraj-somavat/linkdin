import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    },
    firstName: {
        type: String,
        required: true,
        trim: true,
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
    },
    coverImage: {
        type: String,
        default: '',
    },
    headline: {
        type: String,
        default: '',
    },
    skills: {
        type: [String],
        default: [],
    },
    education: {
        type: [
            {
                college: {
                    type: String,
                    default: '',
                },
                degree: {
                    type: String,
                    default: '',
                },
                stream: {
                    type: String,
                    default: '',
                },
            }     
        
        ]
    },
    experience: [{
        company: {
            type: String,
            default: '',
        },
        position: {
            type: String,
            default: '',
        },
        duration: {
            type: String,
            default: '',
        },
    }],
    location: {
        type: String,
        default: '',
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other'],
        default: 'Other',
    },
    connections: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }],
},{
    timestamps: true,
});
 
const User = mongoose.model('User', userSchema);
export default User