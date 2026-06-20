/** @odoo-module **/

import { useService } from "@web/core/utils/hooks";
import { Component, useState, onWillStart } from "@odoo/owl";
import { Layout } from "@web/search/layout";
import { DashboardItem } from "@odoo_dashboard_components/components/dashboard_item/dashboard_item";
import { PieChart } from "@odoo_dashboard_components/components/pie_chart/pie_chart";
import { BarChart } from "@odoo_dashboard_components/components/bar_chart/bar_chart";
// import { RevenueByStageChart } from "./components/revenue_by_stage_chart";

console.log("DashBoardItem After import")

export class CrmLeadDashboard extends Component {
    static template = 'odoo_dashboard_components.CrmLeadDashboard';
    static components = { Layout, DashboardItem, PieChart, BarChart };

    setup() {
        this.stats = useService("crm_statistics");

        this.state = useState({
            totalLeads: 0,
            openLeads: 0,
            wonLeads: 0,
            expectedRevenue: 0,
            groupedRevenue: {
                labels: [],
                values: [],
            },
        });

        onWillStart(async () => {
            const data = await this.stats.loadStatistics();

            this.state.totalLeads = data.totalLeads;
            this.state.openLeads = data.openLeads;
            this.state.wonLeads = data.wonLeads;
            this.state.expectedRevenue = data.expectedRevenue;

            const groupedRevenue = data.groupedRevenue;
            this.state.groupedRevenue.labels = groupedRevenue.map((d) => d.stage);
            this.state.groupedRevenue.values = groupedRevenue.map((d) => d.revenue);
        });
    }
}