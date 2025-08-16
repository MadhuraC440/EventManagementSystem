const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  eventName: { 
    type: String, 
    required: true 
  },
  timeOfEvent: { 
    type: Date, 
    required: true 
  },
  type: { 
    type: String, 
    required: true 
  },
  seat:{
    type:Number,
    required:true},
    price:{
        type:Number,
        required:true}
,
  postedAt: { 
    type: Date, 
    default: Date.now 
  },
  lastEditedAt: { 
    type: Date, 
    default: Date.now 
  },
  postedBy: { 
    type: String, 
    required: true 
  },
});

const Event = mongoose.model('Event', eventSchema);

module.exports = Event;
