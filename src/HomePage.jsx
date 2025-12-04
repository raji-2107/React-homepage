import React, { useContext } from "react"; 
import DataContext from "./DataContext";
import "./styles.css"; // Make sure to import your CSS

export default function HomePage() {
  const { details } = useContext(DataContext);

  return (
    <div className="page-container">
      <div className="card">
        <h1 className="title">Bio Data</h1>
        <table className="bio-table">
          <tbody>
            {Object.entries(details).map(([key, value]) => (
              <tr key={key}>
                <td className="field">{key}</td>
                <td className="value">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
