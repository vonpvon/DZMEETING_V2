/* webapp/controller/ListPage.controller.js */
sap.ui.define([
    "sap/m/MessageToast",
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent"
], function (MessageToast, Controller, UIComponent) {
    "use strict";

    return Controller.extend("vekptrackshp1.controller.ListPage", {

        onInit: function () {
            var oView = this.getView();

            // Try view model, otherwise fall back to owner component model
            var oModel = oView.getModel();
            if (!oModel && this.getOwnerComponent) {
                var oOwnerComp = this.getOwnerComponent();
                if (oOwnerComp) {
                    oModel = oOwnerComp.getModel();
                    if (oModel && !oView.getModel()) {
                        oView.setModel(oModel);
                        console.info("ListPage.onInit: attached owner component default model to view.");
                    }
                }
            }

            if (!oModel) {
                MessageToast.show("⚠️ No default model found on ListPage view (attach failed). Check manifest/dataSource or component bootstrap.");
                console.error("ListPage.onInit: no default model available. Check manifest models/dataSources and index.html/component bootstrapping.");
                return;
            }

            // Attach to table's binding change
            var oTable = this.byId("VekpTable");
            if (oTable) {
                var oItemsBinding = oTable.getBinding("items");
                if (oItemsBinding) {
                    oItemsBinding.attachChange(function () {
                        var iRows = oTable.getItems() ? oTable.getItems().length : 0;
                        console.info("VekpTable items binding changed — visible rows:", iRows);
                        if (iRows === 0) {
                            console.warn("VekpTable bound but contains 0 rows. Check network response for /VEKP.");
                        }
                    });
                } else {
                    console.warn("VekpTable has no 'items' binding yet (view binding may be delayed).");
                }
            } else {
                console.warn("VekpTable control not found in view.");
            }

            // Router listeners
            var oRouter = UIComponent.getRouterFor(this);
            if (oRouter.getRoute("objectPage")) {
                oRouter.getRoute("objectPage").attachPatternMatched(this.onPatternMatched, this);
            }
            if (oRouter.getRoute("objectPageNoList")) {
                oRouter.getRoute("objectPageNoList").attachPatternMatched(this.onPatternMatched, this);
            }
        },

        onPatternMatched: function (oEvent) {
            var oArgs = oEvent.getParameter("arguments");
            var sPath = "/VEKP(trackingnum='" + oArgs.trackingnum + "',delivery='" + oArgs.delivery + "')";
            var oTable = this.byId("VekpTable");

            if (!oTable) {
                return;
            }

            var oSelectedItem = oTable.getItems().find(function (oItem) {
                return oItem.getBindingContext() && oItem.getBindingContext().getPath() === sPath;
            });

            if (oSelectedItem) {
                oTable.setSelectedItem(oSelectedItem);
            }
        },

        // onVekpSelect: function (oEvent) {
        //     var oListItem = oEvent.getParameter("listItem") || oEvent.getSource();
        //     var oContext = oListItem.getBindingContext();
        //     if (!oContext) {
        //         console.warn("onVekpSelect: no binding context on selected item");
        //         return;
        //     }

        //     // Get properties from the selected row
        //     var sTrackingNum = oContext.getProperty("trackingnum");
        //     var sDelivery    = oContext.getProperty("delivery");

        //     // Pass explicit params expected by manifest route
        //     UIComponent.getRouterFor(this).navTo("objectPage", {
        //         trackingnum: sTrackingNum,
        //         delivery: sDelivery
        //     });
        // }
        onVekpSelect: function (oEvent) {
    var oListItem = oEvent.getParameter("listItem") || oEvent.getSource();
    var oContext = oListItem.getBindingContext();
    if (!oContext) {
        console.warn("onVekpSelect: no binding context on selected item");
        return;
    }

    var oData = oContext.getObject(); 
    // Assuming your entity keys are trackingnum and delivery
    var sTracking = oData.trackingnum;
    var sDelivery = oData.delivery;

    UIComponent.getRouterFor(this).navTo("objectPage", {
        trackingnum: sTracking,
        delivery: sDelivery
    });
}

    });
});
