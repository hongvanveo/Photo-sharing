import React from "react";
import {Typography} from "@mui/material";

import "./styles.css";
import models from "../../modelData/models";
import {useParams} from "react-router-dom";
import {BrowserRouter as Router, Routes, Route, Link} from "react-router-dom"; 

/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
    const {userId} = useParams();
    const user = models.userModel(userId);
    console.log(user);
    return (
        <>
          <Typography variant="body1">
            This should be the UserDetail view of the PhotoShare app. Since it is
            invoked from React Router the params from the route will be in property match.
            So this should show details of user: {user.userId}.
            You can fetch the model for the user from models.userModel.
          </Typography>
          <Typography variant="body1">
            Name: {user.first_name} {user.last_name}
          </Typography>
          <Typography variant="body1">Location: {user.location}</Typography>
          <Typography variant="body1">Description: {user.description}</Typography>
          <Link to={`/photos/${userId}`}>View Photo</Link>
        </>
    );
}

export default UserDetail;
