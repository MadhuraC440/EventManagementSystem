const express = require('express');
const router = express.Router();
const mongoose=require('mongoose')
const Ticket = require('../models/Tickets'); 

router.post('/buy', async (req, res) => {
  const {userId, eventId, numberOfPeople } = req.body;
  console.log("purchasedBy:"+userId+"\neventName:"+eventId+"\nnumberOfPeople:"+numberOfPeople)
  try {
    if (!userId || !eventId || !numberOfPeople) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
const purchasedAt=new Date().toISOString()
    const ticket = new Ticket({
      purchasedBy:userId,
      eventName:eventId,
      numberOfPeople,
      purchasedAt
    });

    const savedTicket = await ticket.save();
    res.status(201).json(savedTicket);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to create ticket', error });
  }
});


router.patch('/:id/cancel', async (req, res) => {
  const { id } = req.params;

  try {
    console.log("Ticket id is "+id)
    const ticket = await Ticket.findById(id);

    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    if (ticket.cancellationTime) {
      return res.status(400).json(alert('Ticket is already canceled' ));
    }

    ticket.cancellationTime = new Date();
    const updatedTicket = await ticket.save();

    res.status(200).json(updatedTicket);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to cancel ticket', error });
  }
});

router.get('/', async (req, res) => {
    console.log(mongoose.modelNames());

    try {
      const tickets = await Ticket.find().populate('purchasedBy eventName'); 
      res.status(200).json(tickets);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Failed to fetch tickets', error });
    }
  });
  

  router.get('/:id', async (req, res) => {
    const { id } = req.params;
  
    try {
      const ticket = await Ticket.findById(id).populate('purchasedBy eventName'); 
  
      if (!ticket) {
        return res.status(404).json({ message: 'Ticket not found' });
      }
  
      res.status(200).json(ticket);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Failed to fetch ticket', error });
    }
  });
  
module.exports = router;
