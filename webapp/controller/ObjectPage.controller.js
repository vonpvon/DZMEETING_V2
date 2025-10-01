sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent"
], function (Controller, UIComponent) {
    "use strict";

    return Controller.extend("vekptrackshp1.controller.ObjectPage", {

        onInit: function () {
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
            var sTracking = oArgs.trackingnum;
            var sDelivery = oArgs.delivery;

            if (!sTracking || !sDelivery) {
                console.error("ObjectPage: missing trackingnum or delivery in route args", oArgs);
                return;
            }

            var sPath = "/VEKP(trackingnum='" + sTracking + "',delivery='" + sDelivery + "')";
            this.getView().bindElement({
                path: sPath,
                events: {
                    change: function () {
                        console.info("ObjectPage bound to:", sPath);
                    },
                    dataRequested: function () {
                        console.info("ObjectPage: data request started for", sPath);
                    },
                    dataReceived: function (oData) {
                        console.info("ObjectPage: data received", oData);
                    }
                }
            });
        }
    });
});
