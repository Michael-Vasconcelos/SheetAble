import React, { Fragment, useState } from "react";
import SideBar from "../Sidebar/SideBar";
import "./SearchPage.css";

import { searchData } from "../../Redux/Actions/dataActions";
import { connect } from "react-redux";
import ResultBox from "./ResultBox";

function SearchPage({ searchData }) {

  const [searchValue, setSearchValue] = useState("");
  const [instrument, setInstrument] = useState("");
  const [searchResponse, setSearchResponse] = useState([]);

  const handleSubmit = () => {
    if (searchValue !== "" || instrument !== "") {
      searchData(searchValue, instrument, (data) => {
        setSearchResponse(Array.isArray(data) ? data : []);
      });
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div>
      <Fragment>
        <SideBar />
        <div className="home_content">
          <div className="search_wrapper">
            <div className="search_input_box">
              <input
                type="text"
                name="text"
                placeholder="Search for sheets"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <select
                name="instrument"
                value={instrument}
                onChange={(e) => setInstrument(e.target.value)}
                style={{ marginLeft: "10px", padding: "4px" }}
              >
                <option value="">All Instruments</option>
                <option value="guitar">Guitar</option>
                <option value="piano">Piano</option>
                <option value="violin">Violin</option>
              </select>
              <i
                className="bx bx-search-alt-2 cursor"
                onClick={handleSubmit}
              ></i>
            </div>

            <ResultBox searchResponse={searchResponse} />
          </div>
        </div>
      </Fragment>
    </div>
  );
}

const mapStateToProps = (state) => ({});

const mapActionsToProps = {
  searchData,
};

export default connect(mapStateToProps, mapActionsToProps)(SearchPage);
