import React, { useState } from "react";
import { usePitchStore } from "./stores/usePitchStore";
import "./App.css";

const PitchDashboard = () => {
  const { pitches, addPitch, toggleStatus, updatePrice, getTotalVipPitches } =
    usePitchStore();
  const [name, setName] = useState("");

  const handleAdd = () => {
    if (!name) return;
    addPitch({
      id: Date.now(),
      name,
      status: "available",
      settings: { price: 200, isVip: Math.random() > 0.7 },
    });
    setName("");
  };

  return (
    <div className="container">
      <header className="header">
        <div className="title-section">
          <h1>Quản lý Sân Bóng</h1>
          <p>Hệ thống cập nhật thời gian thực</p>
        </div>
        <div className="stats-group">
          <div className="stat-card">
            <span className="stat-label">Sân VIP</span>
            <span className="stat-value">{getTotalVipPitches()}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Tổng sân</span>
            <span className="stat-value">{pitches.length}</span>
          </div>
        </div>
      </header>

      <div className="add-pitch-form">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nhập tên sân bóng mới..."
        />
        <button onClick={handleAdd} className="btn-add">
          Thêm sân mới
        </button>
      </div>

      <div className="pitch-grid">
        {pitches.map((pitch) => (
          <div key={pitch.id} className={`pitch-card ${pitch.status}`}>
            {pitch.settings.isVip && <div className="vip-badge">VIP</div>}

            <div className="pitch-info">
              <h3>{pitch.name}</h3>
              <p className="status-text">
                {pitch.status === "available"
                  ? "● Đang trống"
                  : "● Đã được đặt"}
              </p>
            </div>

            <div className="price-tag">
              <label>Giá sân ($):</label>
              <input
                type="number"
                value={pitch.settings.price}
                onChange={(e) => updatePrice(pitch.id, Number(e.target.value))}
              />
            </div>

            <button
              className="btn-status"
              onClick={() => toggleStatus(pitch.id)}
            >
              {pitch.status === "available" ? "Đặt sân ngay" : "Trả sân"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PitchDashboard;
