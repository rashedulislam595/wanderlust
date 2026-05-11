import React from 'react';
import { AlertDialog, Button } from "@heroui/react";
import { toast } from 'react-toastify';
import { redirect } from 'next/navigation';

const DeleteDestinationAlert = ({ destination }) => {
    const { _id, destinationName } = destination;
    const handleDelete = async () => {
        const res = await fetch(`http://localhost:5000/destination/${_id}`, {
            method: "DELETE",
        })
        const data = await res.json();
        // console.log("after Data",data)
        if (data.deletedCount > 0) {
            toast.success("Delete successful!", { theme: "dark", position: 'top-center' })
        }
        redirect('/destination')
    }
    return (
        <div>
            <AlertDialog>
                <Button variant="ghost" className="border border-red-400 text-red-600 rounded-md">Delete</Button>
                <AlertDialog.Backdrop>
                    <AlertDialog.Container>
                        <AlertDialog.Dialog className="sm:max-w-96">
                            <AlertDialog.CloseTrigger />
                            <AlertDialog.Header>
                                <AlertDialog.Icon status="danger" />
                                <AlertDialog.Heading>Delete Destination permanently?</AlertDialog.Heading>
                            </AlertDialog.Header>
                            <AlertDialog.Body>
                                <p>
                                    This will permanently delete <strong>{destinationName}</strong> and all of its
                                    data. This action cannot be undone.
                                </p>
                            </AlertDialog.Body>
                            <AlertDialog.Footer>
                                <Button slot="close" variant="tertiary">
                                    Cancel
                                </Button>
                                <Button onClick={handleDelete} slot="close" variant="danger">
                                    Delete
                                </Button>
                            </AlertDialog.Footer>
                        </AlertDialog.Dialog>
                    </AlertDialog.Container>
                </AlertDialog.Backdrop>
            </AlertDialog>
        </div>
    );
};

export default DeleteDestinationAlert;