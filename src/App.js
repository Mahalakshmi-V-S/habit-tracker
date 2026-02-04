import React, { useState } from "react";


const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const NUM_WEEKS = 4;
const NUM_DAYS = WEEK_DAYS.length * NUM_WEEKS;
const DEFAULT_HABITS = [
  "Wake up early",
  "Drink water",
  "Workout",
  "Study"
];

function getTodayIndex() {
  const now = new Date();
  const day = now.getDate();
  return Math.min(day - 1, NUM_DAYS - 1);
}

// Progress bar as a styled div
function ProgressBar({ value }) {
  return (
    <div style={{
      width: "100%",
      height: 10,
      background: "#eaeaea",
      borderRadius: 6,
      marginTop: 4,
      marginBottom: 8,
      overflow: "hidden"
    }}>
      <div
        style={{
          width: `${value}%`,
          height: "100%",
          background: "#0f766e",
          transition: "width .4s cubic-bezier(.4,2.1,.6,.75)"
        }}
      />
    </div>
  );
}

export default function App() {
  // State for habits
  const [habits, setHabits] = useState(
    DEFAULT_HABITS.map(name => ({ name }))
  );  
  // State for checkboxes: [habit][day] = true/false
  const [checks, setChecks] = useState(
    habits.map(() => Array(NUM_DAYS).fill(false))
  );
  // State for new habit input
  const [newHabit, setNewHabit] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [currentWeek, setCurrentWeek] = useState(0); // Week 1


  // When habits are added, sync checks array length
  React.useEffect(() => {
    setChecks(prev =>
      habits.map((h, i) => prev[i] ? prev[i] : Array(NUM_DAYS).fill(false))
    );
  }, [habits]);

  // Handlers
  const handleCheck = (habitIdx, dayIdx) => {
    setChecks(prev => {
      const updated = prev.map(arr => arr.slice());
      updated[habitIdx][dayIdx] = !updated[habitIdx][dayIdx];
  
      // check if current week completed
      const weekStart = currentWeek * 7;
      const weekEnd = weekStart + 7;
  
      const weekCompleted = updated.every(habit =>
        habit.slice(weekStart, weekEnd).every(Boolean)
      );
  
      if (weekCompleted && currentWeek < NUM_WEEKS - 1) {
        setCurrentWeek(w => w + 1);
      }
  
      return updated;
    });
  };
  
  

  const handleAddHabit = e => {
    e.preventDefault();
    const name = newHabit.trim();
    if (
      name &&
      !habits.map(h => h.name.toLowerCase()).includes(name.toLowerCase())
    ) {    
      setHabits([...habits, { name }]);
      setNewHabit("");
    }
  };
  const startEditHabit = (index, currentName) => {
    setEditingIndex(index);
    setEditValue(currentName);
  };
  
  const saveEditHabit = () => {
    if (!editValue.trim()) return;
  
    setHabits(prev =>
      prev.map((h, i) =>
        i === editingIndex ? { ...h, name: editValue.trim() } : h
      )
    );
  
    setEditingIndex(null);
    setEditValue("");
  };
  
  const deleteHabit = (index) => {
    if (!window.confirm("Delete this habit?")) return;
  
    setHabits(prev => prev.filter((_, i) => i !== index));
  };
  

  // Progress calculations
  const habitProgress = checks.map(row =>
    100 * row.filter(Boolean).length / NUM_DAYS
  );
  const totalChecks = checks.flat().filter(Boolean).length;
  const totalPossible = habits.length * NUM_DAYS;
  const overallProgress = totalPossible ? (100 * totalChecks / totalPossible) : 0;

  // Render column headers
  const renderHeaders = () => (
    <th colSpan={7} className="week-header">
      Week {currentWeek + 1}
    </th>
  );
  

  // Render days row
  const renderDaysRow = () =>
    WEEK_DAYS.map(day => (
      <th key={day} className="day-header">
        {day}
      </th>
    ));
  

  // Responsive: keep habit name always visible (sticky left), horizontal scroll on grid
  return (
    <div className="app-bg">
      <style>{`
      body, html, #root { height: 100%; margin: 0; padding: 0; }
      .app-bg {
        min-height: 100vh;
        background: #f8fafc;
        font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
        color: #27313a;
        padding: 0;
        margin: 0;
      }
      .container {
        max-width: 1200px;
        margin: auto;
        padding: 32px 16px 42px 16px;
      }
      .title {
        font-size: 1.9rem;
        font-weight: 700;
        letter-spacing: 1px;
        margin-bottom: 12px;
      }
      .dashboard {
        background: white;
        border-radius: 18px;
        box-shadow: 0 2px 10px rgba(80,120,190,0.08);
        padding: 24px 10px 24px 10px;
        margin-top: 10px;
        overflow-x: auto;
      }
      .tracker-table {
        border-collapse: separate;
        border-spacing: 0;
        width: max-content;
        min-width: 360px;
        margin: auto;
      }
      .tracker-table th, .tracker-table td {
        text-align: center;
        min-width: 40px;
        height: 38px;
        font-size: 1rem;
        font-weight: 400;
        border-bottom: 1px solid #edf2f7;
      }
      .habit-cell {
        min-width: 138px;
        max-width: 180px;
        font-weight: 600;
        text-align: left;
        background: #f6fafe;
        position: sticky;
        left: 0;
        z-index: 2;
        border-right: 1.5px solid #e5e7ef;
      }
      .week-header {
        background: #f0f4f8;
        font-weight: 500;
        font-size: .96rem;
        letter-spacing: .6px;
        border-top: none;
        border-bottom: 1px solid #e4e7ee;
      }
      .day-header {
        font-size: .97rem;
        background: #f9fafb;
        font-weight: 400;
      }
      .checkbox-cell {
        cursor: pointer;
        background: #fff;
      }
      .checkbox {
  appearance: none;
  width: 18px;
  height: 18px;
  border: 2px solid #0f766e;
  border-radius: 2px;
  background: #fff;
  cursor: pointer;
  position: relative;
}

.checkbox:checked {
  background: #0f766e;
  border-color: #0f766e;
}

.checkbox:checked::after {
  content: "✓";
  position: absolute;
  top: -3px;
  left: 2px;
  font-size: 14px;
  font-weight: bold;
  color: white;
}

.checkbox:focus {
  outline: none;
}

      .progress-label {
        font-size: .95rem;
        color: #6b7280;
        font-weight: 500;
      }
      .overall-progress {
        margin-bottom: 15px;
        margin-top: 3px;
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .add-habit {
        display: flex;
        margin-top: 28px;
        margin-bottom: 10px;
        gap: 7px;
      }
      .add-habit input {
        flex: 1;
        font-size: 1rem;
        padding: 8px 14px;
        border-radius: 7px;
        border: 1.2px solid #b7c3d7;
        background: #f7fafc;
        transition: border .18s;
        outline: none;
      }
      .add-habit input:focus {
        border: 1.5px solid #38b2ac;
        background: #edfdfd;
      }
      .add-habit button {
        font-size: 1rem;
        font-weight: 500;
        background: #0f766e;
        color: white;
        border: none;
        border-radius: 7px;
        padding: 0 18px;
        cursor: pointer;
        box-shadow: 0 2px 6px #b2e6f8d6;
        transition: background .18s;
      }
      .add-habit button:hover {
  background: #115e59;
}

      .add-habit button:active {
        background: linear-gradient(90deg,#319795,#2b6cb0);
      }
      .perhabit-progress-bar {
        width: 110px;
        margin-left: 4px;
        display: inline-block;
        vertical-align: middle;
      }
      @media (max-width: 900px) {
        .container {
          max-width: 99vw;
          padding: 2vw 2vw 40px 2vw;
        }
        .dashboard {
          padding-left: 2vw;
          padding-right: 2vw;
        }
        .perhabit-progress-bar {
          width: 70px;
        }
      }
      @media (max-width: 600px) {
        .container {
          padding: 5vw 1vw 64px 1vw;
        }
        .tracker-table th, .tracker-table td {
          min-width: 2.9rem;
          font-size: .99rem;
          padding: 0;
        }
        .habit-cell {
          min-width: 85px;
          font-size: .96rem;
        }
        .perhabit-progress-bar {
          width: 37vw;
          min-width: 47px;
        }
        .add-habit button {
          padding: 0 13px;
        }
          /* ===== FINAL FIT FIX ===== */

html, body {
  width: 100%;
  overflow-x: hidden;
}

.container {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
}

.dashboard {
  max-width: 100%;
}

.tracker-table {
  max-width: 100%;
}

@media (max-width: 768px) {
  .title {
    text-align: center;
    font-size: 1.4rem;
  }

  .overall-progress {
    flex-direction: column;
    align-items: stretch;
  }

  .add-habit {
    flex-direction: column;
  }

  .add-habit button {
    width: 100%;
  }
}

      }
      `}</style>
      <div className="container">
        <div className="title">
          Monthly Habit Tracker
        </div>

        <div className="overall-progress">
          <span className="progress-label">Overall:</span>
          <ProgressBar value={overallProgress} />
          <span style={{ fontWeight: 600, fontSize: ".98rem" }}>
            {Math.round(overallProgress)}%
          </span>
        </div>
        <h3 style={{ textAlign: "center", marginBottom: 10 }}>
  Week {currentWeek + 1}
</h3>

        <div className="dashboard" style={{overflowX:"auto"}}>
          <table className="tracker-table">
            <thead>
              <tr>
                <th className="habit-cell" rowSpan={2} style={{
                  zIndex: 10,
                  background: '#f3f6fa',
                  fontSize: '1.05rem'
                }}>
                  Habit
                </th>
                {renderHeaders()}
                <th className="perhabit-progress-label"
                  rowSpan={2}
                  style={{
                    background: '#f7fafc',
                    minWidth: 110,
                    fontWeight: 500,
                    color: '#6b7280'
                  }}>Progress
                </th>
              </tr>
              <tr>
                {renderDaysRow()}
              </tr>
            </thead>
            <tbody>
              {habits.map((habit, hi) => (
                <tr key={`h${hi}`}>
                  <td className="habit-cell" style={{
  fontWeight: 600,
  background: '#f6fafe'
}}>
  {editingIndex === hi ? (
    <input
      value={editValue}
      onChange={e => setEditValue(e.target.value)}
      onBlur={saveEditHabit}
      onKeyDown={e => e.key === "Enter" && saveEditHabit()}
      autoFocus
      style={{
        width: "90%",
        fontSize: "1rem",
        padding: "3px 6px",
        borderRadius: 6,
        border: "1px solid #38b2ac"
      }}
    />
  ) : (
    <>
      <span>{habit.name}</span>

      <button
        onClick={() => startEditHabit(hi, habit.name)}
        title="Edit"
        style={{
          marginLeft: 6,
          border: "none",
          background: "none",
          cursor: "pointer"
        }}
      >
        ✏️
      </button>

      <button
        onClick={() => deleteHabit(hi)}
        title="Delete"
        style={{
          marginLeft: 4,
          border: "none",
          background: "none",
          cursor: "pointer",
          color: "#e11d48"
        }}
      >
        🗑️
      </button>
    </>
  )}
</td>

{Array.from({ length: 7 }).map((_, di) => {
  const realIndex = currentWeek * 7 + di;
  return (
    <td className="checkbox-cell" key={`${hi}-${realIndex}`}>
      <input
        type="checkbox"
        className="checkbox"
        checked={checks[hi]?.[realIndex] || false}
        onChange={() => handleCheck(hi, realIndex)}
      />
    </td>
  );
})}

                  <td>
                    <div className="perhabit-progress-bar">
                      <ProgressBar value={habitProgress[hi]} />
                      <span style={{fontSize: ".87rem", color: "#0f766e"}}>
                        {Math.round(habitProgress[hi])}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form className="add-habit" onSubmit={handleAddHabit} autoComplete="off" spellCheck={false}>
          <input
            type="text"
            placeholder="Add new habit..."
            value={newHabit}
            maxLength={22}
            onChange={e => setNewHabit(e.target.value)}
            aria-label="New habit"
          />
          <button type="submit" disabled={!newHabit.trim()}>
            Add
          </button>
        </form>

        <div style={{
          fontSize: ".95rem",
          color: "#8eafb9",
          marginTop: "12px",
          textAlign: "center"
        }}>
          <span role="img" aria-label="Calendar">🗓️</span> Spreadsheet-style monthly grid &middot; No login &middot; All habits, all days <br/>
          <span style={{fontSize: ".91rem"}}>Best used on your private device. Data not saved if the page reloads.</span>
        </div>
      </div>
    </div>
  );
}
