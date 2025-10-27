import React, { Fragment } from "react";
import { Dialog, DialogActions, DialogTitle, Button } from "@mui/material";

function TodoDetails({ todoDetails, openDialog, handleClose }) {
  return (
    <Fragment>
      <Dialog open={openDialog} onClose={handleClose}>
        <DialogTitle>{todoDetails?.todo}</DialogTitle>
        <DialogActions>
          <Button onClick={handleClose} variant="contained" color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Fragment>
  );
}

export default TodoDetails;
