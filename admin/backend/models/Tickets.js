const mongoose = require('mongoose');
const User=require('D:/MERN/backend/models/Users.js')
const ticketSchema = new mongoose.Schema({
  purchasedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  eventName: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Event', 
    required: true 
  },
  numberOfPeople: { 
    type: Number, 
    required: true,
    min: 1 
  },
  purchasedAt: { 
    type: Date, 
    default: Date.now 
  },
  cancellationTime: { 
    type: Date, 
    default: null 
  }
});


const Ticket = mongoose.model('Ticket', ticketSchema);

module.exports = Ticket;
