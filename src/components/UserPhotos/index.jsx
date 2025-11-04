import React from "react";
import { Typography } from "@mui/material";

import "./styles.css";
import models from "../../modelData/models";
import {useParams} from "react-router-dom";

/**
 * Define UserPhotos, a React component of Project 4.
 */
function UserPhotos () {
    const {userId} = useParams();
    const photos = models.photoOfUserModel(userId);
    return (
      // <Typography variant="body1">
      //   This should be the UserPhotos view of the PhotoShare app. Since it is
      //   invoked from React Router the params from the route will be in property
      //   match. So this should show details of user:
      //   {user.userId}. You can fetch the model for the user
      //   from models.photoOfUserModel(userId):
      // </Typography>
      <Typography variant="body1">
        {photos.map((i) => (
          <div>
            <img src={`/images/${i.file_name}`} />
            {i.comments && i.comments.length > 0 ? (
              i.comments.map((j) => <p>{j.comment}</p>) 
            ) : (<p>No comment</p>)}
          </div>
        ))}
      </Typography>
    );
}

export default UserPhotos;
