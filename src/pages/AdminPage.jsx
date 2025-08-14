import React, { useState } from "react";
import axios from "axios";

import "./AdminPage.css";

function AdminPage() {
  const [activeSection, setActiveSection] = useState("home");
  const [showSubmenu, setShowSubmenu] = useState(false); // Toggle for JTicketing
  const [showTabs, setShowTabs] = useState(false);
  const [activeTab, setActiveTab] = useState("details");
  const [ticketType, setTicketType] = useState("");
  const [availability, setAvailability] = useState("unlimited");
  const [submittedEvents, setSubmittedEvents] = useState([]);

  const [savedEventId, setSavedEventId] = useState(null);

  const [formData, setFormData] = useState({
    ticketType: "",
    ticketPrice: "",
    bookingEndDate: "",
    availability: "unlimited",
    maxTicketsPerOrder: "",
    seatsCount: "",
    remainingSeats: "",
  });

// const handleChange = (e) => {
//   const { name, value } = e.target;
//   setFormData((prev) => ({
//     ...prev,
//     [name]: value,
//   }));
// };
  const handleAddClick = () => {
    setShowTabs((prev) => !prev);

    // Optional: Reset forms when closing
    if (showTabs) {
      setEventData(initialEventData);
      setFormData({
        ticketPrice: "",
        bookingEndDate: "",
        maxTicketsPerOrder: "",
        seatsCount: "",
        remainingSeats: "",
      });
      setTicketType("");
      setAvailability("unlimited");
      setActiveTab("details");
    }
  };

  const initialEventData = {
    title: "",
    startDate: "",
    endDate: "",
    location: "",
    description: "",
    image: null,
    bookingStartDate: "",
    bookingEndDate: "",
  };
// Nilesh code
 // 🔽 Add this at the top of your component
 

 const [tickets, setTickets] = useState([
  {
    ticketType: "",
    ticketPrice: "",
    bookingEndDate: "",
    availability: "unlimited",
    maxTicketsPerOrder: "",
    seatsCount: "",
    remainingSeats: "",
  },
]);

const handleChange = (index, e) => {
  const { name, value } = e.target;
  const updatedTickets = [...tickets];
  updatedTickets[index][name] = value;
  setTickets(updatedTickets);
};

const handleAddTicket = () => {
  setTickets([
    ...tickets,
    {
      ticketType: "",
      ticketPrice: "",
      bookingEndDate: "",
      availability: "unlimited",
      maxTicketsPerOrder: "",
      seatsCount: "",
      remainingSeats: "",
    },
  ]);
};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!savedEventId) {
    alert("Event ID not found. Please submit event details first.");
    return;
  }

  const ticketsWithEventId = tickets.map((ticket) => ({
    ...ticket,
    eventId: savedEventId,
  }));

  try {
    const response = await axios.post("http://localhost:8000/api/ticketype", {
      tickets: ticketsWithEventId,
    });

    console.log("✅ Tickets saved:", response.data);
    alert("Tickets saved successfully!");
  } catch (err) {
    console.error("❌ Error saving tickets:", err);
    alert("Failed to save tickets.");
  }
};

// nilesh code end

const [eventData, setEventData] = useState(initialEventData);

const handleEventSubmit = async (e) => {
  e.preventDefault();

  // Basic validation
  const requiredFields = [
    "title",
    "location",
    "description",
    "startDate",
    "endDate",
    "image",
    "bookingStartDate",
    "bookingEndDate",
  ];

  const isMissing = requiredFields.some((field) => !eventData[field]);
  if (isMissing) {
    alert("Please fill all required fields.");
    return;
  }

  try {

    const formData = new FormData();

Object.keys(eventData).forEach((key) => {
  if (key === "image") {
    formData.append("image", eventData.image); // actual File object
  } else {
    formData.append(key, eventData[key]);
  }
});

const response = await axios.post("http://localhost:8000/api/event", formData, {
  headers: {
    "Content-Type": "multipart/form-data",
  },
});
    // const response = await axios.post("http://localhost:8000/api/event", eventData);
    const eventId = response.data.eventId;

    console.log(eventData);

    setSavedEventId(eventId);
    setActiveTab("tickets");
    setShowTabs(true);
  } catch (error) {
    console.error("Error saving event:", error);
    alert("Failed to save event.");
  }
};


  // const handleAddClick = () => {
  //   setShowTabs(true);
  // };

  return (
    <div className="admin-wrapper">
      <div className="admin-right">
        <div className="sidebar">
          <ul>
            <li onClick={() => setActiveSection("home")}>
              <i className="fa fa-home" style={{ marginRight: "8px" }}></i>
              Home Dashboard
            </li>

            <li
              className="menu-heading"
              onClick={() => setShowSubmenu(!showSubmenu)}
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span>
                <i className="fa fa-ticket" style={{ marginRight: "8px" }}></i>
                JTicketing
              </span>
              <i
                className={`fa ${
                  showSubmenu ? "fa-angle-down" : "fa-angle-right"
                }`}
                style={{ marginLeft: "10px" }}
              ></i>
            </li>

            {showSubmenu && (
              <ul className="submenu">
                <li onClick={() => setActiveSection("event")}>
                  <i
                    className="fa fa-calendar"
                    style={{ marginRight: "6px" }}
                  ></i>
                  Event
                </li>
                <li onClick={() => setActiveSection("order")}>
                  <i
                    className="fa fa-shopping-cart"
                    style={{ marginRight: "6px" }}
                  ></i>{" "}
                  Order
                </li>

                <li onClick={() => setActiveSection("report")}>
                  <i
                    className="fa fa-bar-chart"
                    style={{ marginRight: "6px" }}
                  ></i>{" "}
                  Report
                </li>
              </ul>
            )}
          </ul>
        </div>
      </div>

      <div className="admin-left">
        <h1>Administrator Panel</h1>
        <hr />
        {activeSection === "event" && !showTabs && (
          <button className="addbtn" onClick={handleAddClick}>
            <i className="fa fa-plus" style={{ marginRight: "5px" }}></i>
            Add Event
          </button>
        )}

        {activeSection === "event" && showTabs && (
          <button
            className="addbtn"
            onClick={() => {
              setShowTabs(false);
              setEventData(initialEventData);
              setFormData({
                ticketPrice: "",
                bookingEndDate: "",
                maxTicketsPerOrder: "",
                seatsCount: "",
                remainingSeats: "",
              });
              setTicketType("");
              setAvailability("unlimited");
              setActiveTab("details");
            }}
          >
            <i className="fa fa-times" style={{ marginRight: "5px" }}></i>
            Close
          </button>
        )}

        {activeSection === "event" && !showTabs && (
          <>
            {submittedEvents.length === 0 ? (
              <div
                className="empty-state"
                style={{
                  marginTop: "30px",
                  textAlign: "center",
                  color: "#888",
                }}
              >
                <p>
                  No event form open. Click "Add Event" to create a new event.
                </p>
              </div>
            ) : (
              <div className="event-table" style={{ marginTop: "20px" }}>
                <h3>Submitted Events</h3>
                <table
                  className="event-data-table"
                  style={{ width: "100%", borderCollapse: "collapse" }}
                >
                  <thead>
                    <tr style={{ backgroundColor: "#f5f5f5" }}>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                        Event Title
                      </th>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                        Event Location
                      </th>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                        Start Date
                      </th>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                        End Date
                      </th>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                        Booking Start
                      </th>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                        Booking End
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {submittedEvents.map((event, index) => (
                      <tr key={index}>
                        <td
                          style={{ border: "1px solid #ccc", padding: "8px" }}
                        >
                          {event.title}
                        </td>
                        <td
                          style={{ border: "1px solid #ccc", padding: "8px" }}
                        >
                          {event.location}
                        </td>
                        <td
                          style={{ border: "1px solid #ccc", padding: "8px" }}
                        >
                          {event.startDate}
                        </td>
                        <td
                          style={{ border: "1px solid #ccc", padding: "8px" }}
                        >
                          {event.endDate}
                        </td>
                        <td
                          style={{ border: "1px solid #ccc", padding: "8px" }}
                        >
                          {event.bookingStartDate}
                        </td>
                        <td
                          style={{ border: "1px solid #ccc", padding: "8px" }}
                        >
                          {event.bookingEndDate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* Tabs */}
        {showTabs && (
          <div className="tabs-section">
            <div className="tab-headers">
              {/* <button
                className={activeTab === "details" ? "active-tab" : ""}
                onClick={() => setActiveTab("details")}
              >
                Event Details
              </button>
              <button
                className={activeTab === "ticket" ? "" : ""}
                onClick={() => setActiveTab("ticket")}
              >
                Ticket Types
              </button> */}
              <button
                className={activeTab === "details" ? "active-tab" : ""}
                onClick={() => setActiveTab("details")}
              >
                Event Details
              </button>

              <button
                className={activeTab === "ticket" ? "active-tab" : ""}
                onClick={() => setActiveTab("ticket")}
              >
                Ticket Types
              </button>
            </div>

            <div className="tab-content">
              {activeTab === "details" && (
                <div>
                  {/* <p>Event Details Form</p> */}
                  <div className="event-form-admin">
                    <form
                      onSubmit={handleEventSubmit}>
        
                      <div className="form-row">
                        <div className="form-field">
                          <label>Event Title*</label>
                          <input
                            type="text"
                            value={eventData.title}
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                title: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                        <div className="form-field">
                          <label>Location</label>
                          <input
                            type="text"
                            value={eventData.location}
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                location: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="form-field">
                          <label>Description</label>
                          <textarea
                            rows="2"
                            value={eventData.description}
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                description: e.target.value,
                              })
                            }
                          ></textarea>
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-field">
                          <label>Start Date*</label>
                          <input
                            type="date"
                            value={eventData.startDate}
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                startDate: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                        <div className="form-field">
                          <label>End Date*</label>
                          <input
                            type="date"
                            value={eventData.endDate}
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                endDate: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-field">
                          <label>Upload Image</label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                image: e.target.files[0],
                              })
                            }
                          />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field">
                          <label>Booking Start Date</label>
                          <input
                            type="date"
                            value={eventData.bookingStartDate}
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                bookingStartDate: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="form-field">
                          <label>Booking End Date</label>
                          <input
                            type="date"
                            value={eventData.bookingEndDate}
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                bookingEndDate: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>

                      <div className="form-actions">
                        <button type="submit" className="save-btn">
                          Save
                        </button>
                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => setEventData(initialEventData)}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {activeTab === "ticket" && (
                <div>
                  {/* Ticket Types Content */}
                  {/* <p>Event Tickets Type</p> */}

                  {/* <form className="ticket-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-field">
                        <label>Ticket Type</label>
                        <select
                          name="ticketType"
                          value={ticketType}
                          onChange={(e) => setTicketType(e.target.value)}
                          required
                        >
                          <option value="">-- Select Type --</option>
                          <option value="free">Free</option>
                          <option value="silver">Silver</option>
                          <option value="gold">Gold</option>
                        </select>
                      </div>

                      <div className="form-field">
                        <label>Ticket Price</label>
                        <input
                          type="number"
                          name="ticketPrice"
                          value={formData.ticketPrice}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="form-field">
                        <label>Booking End Date</label>
                        <input
                          type="date"
                          name="bookingEndDate"
                          value={formData.bookingEndDate}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-field">
                        <label>Seat Availability</label>
                        <select
                          name="availability"
                          value={availability}
                          onChange={(e) => setAvailability(e.target.value)}
                        >
                          <option value="unlimited">Unlimited</option>
                          <option value="limited">Limited</option>
                        </select>
                      </div>

                      {(availability === "unlimited" ||
                        availability === "limited") && (
                        <div className="form-field">
                          <label>Maximum Tickets Per Order</label>
                          <input
                            type="number"
                            name="maxTicketsPerOrder"
                            value={formData.maxTicketsPerOrder}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      )}

                      {availability === "limited" && (
                        <>
                          <div className="form-field">
                            <label>Seats Count</label>
                            <input
                              type="number"
                              name="seatsCount"
                              value={formData.seatsCount}
                              onChange={handleChange}
                              required
                            />
                          </div>

                          <div className="form-field">
                            <label>Remaining Seats</label>
                            <input
                              type="number"
                              name="remainingSeats"
                              value={formData.remainingSeats}
                              onChange={handleChange}
                              required
                            />
                          </div>
                        </>
                      )}
                    </div>

                    <div className="form-actions">
                      <button type="submit" className="save-btn">
                        Save Ticket
                      </button>
                    </div>
                  </form> */}


<form className="ticket-form" onSubmit={handleSubmit}>
      {tickets.map((ticket, index) => (
        <div key={index} className="ticket-block">
          <div className="form-row">
            <div className="form-field">
              <label>Ticket Type</label>
              <select
                name="ticketType"
                value={ticket.ticketType}
                onChange={(e) => handleChange(index, e)}
                required
              >
                <option value="">-- Select Type --</option>
                <option value="free">Free</option>
                <option value="silver">Silver</option>
                <option value="gold">Gold</option>
              </select>
            </div>

            <div className="form-field">
              <label>Ticket Price</label>
              <input
                type="number"
                name="ticketPrice"
                value={ticket.ticketPrice}
                onChange={(e) => handleChange(index, e)}
                required
              />
            </div>

            <div className="form-field">
              <label>Booking End Date</label>
              <input
                type="date"
                name="bookingEndDate"
                value={ticket.bookingEndDate}
                onChange={(e) => handleChange(index, e)}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Seat Availability</label>
              <select
                name="availability"
                value={ticket.availability}
                onChange={(e) => handleChange(index, e)}
              >
                <option value="unlimited">Unlimited</option>
                <option value="limited">Limited</option>
              </select>
            </div>

            {(ticket.availability === "unlimited" ||
              ticket.availability === "limited") && (
              <div className="form-field">
                <label>Maximum Tickets Per Order</label>
                <input
                  type="number"
                  name="maxTicketsPerOrder"
                  value={ticket.maxTicketsPerOrder}
                  onChange={(e) => handleChange(index, e)}
                  required
                />
              </div>
            )}

            {ticket.availability === "limited" && (
              <>
                <div className="form-field">
                  <label>Seats Count</label>
                  <input
                    type="number"
                    name="seatsCount"
                    value={ticket.seatsCount}
                    onChange={(e) => handleChange(index, e)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Remaining Seats</label>
                  <input
                    type="number"
                    name="remainingSeats"
                    value={ticket.remainingSeats}
                    onChange={(e) => handleChange(index, e)}
                    required
                  />
                </div>
              </>
            )}
          </div>
          <hr />
        </div>
      ))}

      <div className="form-actions">
        <button type="button" onClick={handleAddTicket}>
          + Add Ticket
        </button>
        <button type="submit" className="save-btn">
          Save All Tickets
        </button>
      </div>
    </form>


      
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPage;
