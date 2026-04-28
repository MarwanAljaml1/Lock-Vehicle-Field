var WorkOrderHelper = WorkOrderHelper || {};

WorkOrderHelper.Form = {
    // 1. This runs when the form first opens
    onLoad: function (executionContext) {
        var formContext = executionContext.getFormContext();

        // Check if we need to lock the field immediately upon opening
        WorkOrderHelper.Form.lockAssetField(formContext);

        // Register the event to run AFTER the user clicks Save
        formContext.data.entity.addOnPostSave(WorkOrderHelper.Form.onPostSave);
    },

    // 2. This runs immediately after a successful save to the database
    onPostSave: function (executionContext) {
        var formContext = executionContext.getFormContext();
        
        var assetField = formContext.getAttribute("msdyn_customerasset");

        // If the field has data, lock it and close the form
        if (assetField && assetField.getValue() != null) {
            
            // Lock the field
            WorkOrderHelper.Form.lockAssetField(formContext);
            
            // Close the form
            console.log("DEBUG: Customer Asset has data. Closing form after save.");
            formContext.ui.close();
            
        } else {
            console.log("DEBUG: Customer Asset is empty. Form saved but staying open.");
            // If you want the form to close ALWAYS (even if empty), 
            // just move the formContext.ui.close() outside of this IF statement.
        }
    },

    // Helper function to check for data and lock the field
    lockAssetField: function (formContext) {
        var assetField = formContext.getAttribute("msdyn_customerasset");
        var assetControl = formContext.getControl("msdyn_customerasset");

        // If the field exists on the form AND has a value
        if (assetField && assetControl && assetField.getValue() != null) {
            // Lock it (Read-Only)
            assetControl.setDisabled(true);
            console.log("DEBUG: Locked msdyn_customerasset field.");
        }
    }
};