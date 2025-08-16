import React, { useState } from "react";
import axios from "axios";

const AddEvent = () => {
  const [eventData, setEventData] = useState({
    eventName: "",
    timeOfEvent: "",
    type: "",
    seat: 0,
    price: 0,
    postedBy: "",
  });

  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEventData({ ...eventData, [name]: value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleImageUpload = async () => {
    if (!image) {
      setMessage("Please select an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await axios.post("http://localhost:3000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setImageUrl(response.data.filePath);
      setMessage("Image uploaded successfully!");
    } catch (error) {
      setMessage("Failed to upload image: " + (error.response?.data?.message || error.message));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imageUrl) {
      setMessage("Please upload an image before submitting.");
      return;
    }

    try {
      const eventResponse = await axios.post("http://localhost:3000/events", {
        ...eventData,
        imageUrl,
      });

      setMessage("Event and image uploaded successfully!");
      setEventData({
        eventName: "",
        timeOfEvent: "",
        type: "",
        seat: 0,
        price: 0,
        postedBy: "",
      });
      setImage(null);
      setImageUrl("");
    } catch (error) {
      setMessage("Failed to add event: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "500px" }}>
      <h2 className="text-center mb-3">Add Event</h2>
      <form onSubmit={handleSubmit} className="shadow-sm p-3 rounded bg-light">
        <div className="mb-2">
          <label className="form-label">Event Name</label>
          <input
            type="text"
            name="eventName"
            value={eventData.eventName}
            onChange={handleChange}
            className="form-control form-control-sm"
            required
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Time of Event</label>
          <input
            type="datetime-local"
            name="timeOfEvent"
            value={eventData.timeOfEvent}
            onChange={handleChange}
            className="form-control form-control-sm"
            required
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Type</label>
          <input
            type="text"
            name="type"
            value={eventData.type}
            onChange={handleChange}
            className="form-control form-control-sm"
            required
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Seats</label>
          <input
            type="number"
            name="seat"
            value={eventData.seat}
            onChange={handleChange}
            className="form-control form-control-sm"
            required
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Price</label>
          <input
            type="number"
            name="price"
            value={eventData.price}
            onChange={handleChange}
            className="form-control form-control-sm"
            required
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Posted By</label>
          <input
            type="text"
            name="postedBy"
            placeholder="Enter email"
            value={eventData.postedBy}
            onChange={handleChange}
            className="form-control form-control-sm"
            required
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Event Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="form-control form-control-sm"
          />
          <button
            type="button"
            onClick={handleImageUpload}
            className="btn btn-sm btn-primary mt-2"
          >
            Upload Image
          </button>
        </div>
        {imageUrl && (
          <p className="text-center small">
            Image uploaded:{" "}
            <a
              href={`http://localhost:3000${imageUrl}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Image
            </a>
          </p>
        )}
        <div className="text-center">
          <button type="submit" className="btn btn-sm btn-success">
            Add Event
          </button>
        </div>
      </form>
      {message && <p className="mt-3 text-center small">{message}</p>}
    </div>
  );
};

export default AddEvent;
