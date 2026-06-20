// /** @odoo-module **/
//
// import { Component, useState, onWillStart } from "@odoo/owl";
// import { useService } from "@web/core/utils/hooks";
// import { GraphRenderer } from "@web/views/graph/graph_renderer";
//
// export class RevenueByStageChart extends Component {
//     static template = "learaning_dashboard.RevenueByStageChart";
//     static components = { GraphRenderer };
//
//     setup() {
//         this.crmDashboard = useService("crm_dashboard");
//
//         this.state = useState({
//             chartData: null,
//         });
//
//         onWillStart(async () => {
//             const data = await this.crmDashboard.getRevenueByStage();
//
//             this.state.chartData = {
//                 type: "bar",
//                 data: {
//                     labels: data.map((d) => d.stage),
//                     datasets: [{
//                         label: "Expected Revenue",
//                         data: data.map((d) => d.revenue),
//                     }],
//                 },
//                 options: {
//                     responseive: true,
//                     plugins: {
//                         legend: { display: false },
//                     },
//                 },
//             };
//         });
//     }
// }