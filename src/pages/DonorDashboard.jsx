import React, { useEffect, useState } from "react";
import API from '../services/api';
import Navbar from "../components/Navbar";

const DonorDashboard = () => {
  const donorId = localStorage.getItem("id");
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [newDonation, setNewDonation] = useState({
    foodType: "",
    quantity: "",
    quantityUnit: "kgs",
    expiryDate: "",
    pickupLocation: "",
    foodImage: null,
  });
  const [editDonation, setEditDonation] = useState(null);

  useEffect(() => {
     const user = JSON.parse(localStorage.getItem('user'));
  var  donorId = user ? user.id : null;
    if (!donorId) return;
    const fetchDonations = async () => {
      try {
        const res = await API.get(`/donations/donor/${donorId}`);
        console.log('don',res);
        setDonations(res.data);
      } catch (err) {
        console.error("Error fetching donations:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDonations();
     
  }, [donorId]);

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);
  const openEditModal = (donation) => {
    const [quantityValue, quantityUnit] = donation.quantity.split(" ");
    setEditDonation({ ...donation, quantity: quantityValue, quantityUnit });
    setShowEditModal(true);
  };
  const closeEditModal = () => {
    setEditDonation(null);
    setShowEditModal(false);
  };

  const handleInputChange = (e) =>
    setNewDonation({ ...newDonation, [e.target.name]: e.target.value });

  const handleFileChange = (e) =>
    setNewDonation({ ...newDonation, foodImage: e.target.files[0] });

  const handleEditInputChange = (e) =>
    setEditDonation({ ...editDonation, [e.target.name]: e.target.value });

 const handleDonateNow = async (e) => {
  e.preventDefault();
    const user = JSON.parse(localStorage.getItem('user'));
  const donorId = user ? user.id : null;

  if (!donorId) {
    alert("User not logged in.");
    return;
  }
  const { foodType, quantity, quantityUnit, expiryDate, pickupLocation, foodImage } = newDonation;

  console.log("Submitting donation with data:", {
    donorId,
    foodType,
    quantity: quantity,
      quantityUnit:quantityUnit,
    expiryDate: expiryDate,
    pickupLocation,
  });

  if (!foodType || !quantity || !expiryDate || !pickupLocation) {
    alert("Please fill all fields");
    return;
  }

  // Create FormData for file upload
  const formData = new FormData();
  formData.append('donorId', donorId);
  formData.append('foodType', foodType);
  formData.append('quantity', quantity);
  formData.append('quantityUnit', quantityUnit);
  formData.append('expiryDate', expiryDate);
  formData.append('pickupLocation', pickupLocation);
  if (foodImage) {
    formData.append('foodImage', foodImage);
  }

  try {
    const res = await API.post("/donations", formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    console.log("Donation successful, response:", res.data);
    setDonations([res.data, ...donations]);
    setNewDonation({
      donorId:donorId,
      foodType: "",
      quantity: "",
      quantityUnit: "kgs",
      expiryDate: "",
      pickupLocation: "",
      foodImage: null,
    });
    closeModal();
  } catch (err) {
    console.error("Error donating:", err);
    if (err.response) {
      console.log("Server responded with:", err.response.data);
      console.log("Status code:", err.response.status);
    } else if (err.request) {
      console.log("No response received:", err.request);
    } else {
      console.log("Error setting up request:", err.message);
    }
    alert("Donation failed");
  }
};
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const { _id, foodType, quantity, quantityUnit, expiryDate, pickupLocation } =
      editDonation;
    try {
      const res = await API.put(`/donations/${_id}`, {
        foodType,
        quantity: `${quantity} ${quantityUnit}`,
        bestBefore: expiryDate,
        pickupLocation,
      });
      setDonations(
        donations.map((d) => (d._id === _id ? res.data : d))
      );
      closeEditModal();
    } catch (err) {
      console.error("Error editing donation:", err);
      alert("Failed to update donation");
    }
  };

  const cancelDonation = async (id) => {
    if (!window.confirm("Cancel this donation?")) return;
    try {
      await axios.delete(`/donations/${id}`);
      setDonations(donations.filter((d) => d._id !== id));
    } catch (err) {
      console.error("Error cancelling:", err);
      alert("Failed to cancel");
    }
  };

  const showDetails = (donation) => {
    alert(`Details:\n${Object.entries(donation)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n")}`);
  };

  const showProof = (donation) => {
    if (!donation.proof) return alert("No proof uploaded yet.");
    window.open(donation.proof, "_blank");
  };

  const cancellableStatuses = ["Pending Pickup", "NGO Assigned", "Accepted by NGO"];
  const editableStatuses = ["Pending Pickup"];
  const activeDonations = donations.filter(
    (d) => d.status !== "Delivered" && d.status !== "Cancelled"
  );
  const completedDeliveries = donations.filter((d) => d.status === "Delivered").length;
  const totalFoodDonated = donations
    .filter((d) => d.status === "Delivered")
    .reduce((sum, d) => {
      const val = parseFloat(d.quantity.split(" ")[0]);
      return sum + (isNaN(val) ? 0 : val);
    }, 0);

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2>Welcome, Donor!</h2>
        <div className="row mt-3">
          <div className="col-md-4">
            <div className="card bg-success text-white">
              <div className="card-body">
                <h5>Total Food Donated</h5>
                <h3>{totalFoodDonated} kgs</h3>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-warning text-white">
              <div className="card-body">
                <h5>Active Requests</h5>
                <h3>{activeDonations.length}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-info text-white">
              <div className="card-body">
                <h5>Completed Deliveries</h5>
                <h3>{completedDeliveries}</h3>
              </div>
            </div>
          </div>
        </div>

        <button className="btn btn-primary mt-4" onClick={openModal}>
          Donate Now
        </button>

        <h4 className="mt-5">Active Donations</h4>
        {loading ? (
          <p>Loading...</p>
        ) : activeDonations.length === 0 ? (
          <p>No active donations.</p>
        ) : (
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Food Type</th>
                <th>Quantity</th>
                <th>Expiry Date</th>
                <th>Status</th>
                <th>Pickup Location</th>
                <th>Proof</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {activeDonations.map((donation) => (
                <tr key={donation._id}>
                  <td onClick={() => showDetails(donation)}>{donation.foodType}</td>
                  <td>{donation.quantity}</td>
                  <td>{donation.bestBefore}</td>
                  <td>{donation.status}</td>
                  <td>{donation.pickupLocation}</td>
                  <td>
                    {donation.proof ? (
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => showProof(donation)}
                      >
                        View
                      </button>
                    ) : (
                      "No proof"
                    )}
                  </td>
                  <td>
                    {editableStatuses.includes(donation.status) && (
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => openEditModal(donation)}
                      >
                        Edit
                      </button>
                    )}
                    {cancellableStatuses.includes(donation.status) && (
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => cancelDonation(donation._id)}
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <h4 className="mt-5">All Donations</h4>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Food Type</th>
              <th>Quantity</th>
              <th>Expiry Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((d) => (
              <tr key={d._id}>
                <td>{d.foodType}</td>
                <td>{d.quantity}</td>
                <td>{d.bestBefore}</td>
                <td>{d.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal for Donate Now */}
      {showModal && (
        <div className="modal d-block" tabIndex="-1">
          <div className="modal-dialog">
            <form onSubmit={handleDonateNow} className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">New Donation</h5>
                <button type="button" className="btn-close" onClick={closeModal}></button>
              </div>
              <div className="modal-body">
                <input type="text" className="form-control mb-2" name="foodType" placeholder="Food Type" value={newDonation.foodType} onChange={handleInputChange} />
                <div className="d-flex mb-2">
                  <input type="number" className="form-control me-2" name="quantity" placeholder="Quantity" value={newDonation.quantity} onChange={handleInputChange} />
                  <select className="form-control" name="quantityUnit" value={newDonation.quantityUnit} onChange={handleInputChange}>
                    <option value="kgs">kgs</option>
                    <option value="litres">litres</option>
                    <option value="packets">packets</option>
                  </select>
                </div>
                <input type="date" className="form-control mb-2" name="expiryDate" value={newDonation.expiryDate} onChange={handleInputChange} />
                <input type="text" className="form-control mb-2" name="pickupLocation" placeholder="Pickup Location" value={newDonation.pickupLocation} onChange={handleInputChange} />
                <input type="file" className="form-control mb-2" name="foodImage" accept="image/*" onChange={handleFileChange} />
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary">Donate</button>
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal for Edit Donation */}
      {showEditModal && editDonation && (
        <div className="modal d-block" tabIndex="-1">
          <div className="modal-dialog">
            <form onSubmit={handleEditSubmit} className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Donation</h5>
                <button type="button" className="btn-close" onClick={closeEditModal}></button>
              </div>
              <div className="modal-body">
                <input type="text" className="form-control mb-2" name="foodType" value={editDonation.foodType} onChange={handleEditInputChange} />
                <div className="d-flex mb-2">
                  <input type="number" className="form-control me-2" name="quantity" value={editDonation.quantity} onChange={handleEditInputChange} />
                  <select className="form-control" name="quantityUnit" value={editDonation.quantityUnit} onChange={handleEditInputChange}>
                    <option value="kgs">kgs</option>
                    <option value="litres">litres</option>
                    <option value="packets">packets</option>
                  </select>
                </div>
                <input type="date" className="form-control mb-2" name="expiryDate" value={editDonation.expiryDate} onChange={handleEditInputChange} />
                <input type="text" className="form-control mb-2" name="pickupLocation" value={editDonation.pickupLocation} onChange={handleEditInputChange} />
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary">Save Changes</button>
                <button type="button" className="btn btn-secondary" onClick={closeEditModal}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default DonorDashboard;
