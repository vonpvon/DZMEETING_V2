sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent"
], function (Controller, UIComponent) {
    "use strict";

    return Controller.extend("vekptrackshp1.controller.App", {
        
        onInit: function () {
            // Router init for FCL navigation
            var oRouter = UIComponent.getRouterFor(this);
            oRouter.initialize();
        }
    });
});
