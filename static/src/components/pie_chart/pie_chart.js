/** @odoo-module **/

import { Component, useRef, onWillStart, onMounted, onWillUnmount } from "@odoo/owl";
import { loadJS } from "@web/core/assets";

export class PieChart extends Component {
    static template = "odoo_dashboard_components.PieChart";
    static props = {
        labels: { type: Array },
        values: { type: Array },
        title: { type: String, optional: true },
        slots: { type: Object, optional: true }
    };

    setup() {
        this.canvaRef = useRef("canvas");
        this.chart = null;

        onWillStart(async () => {
            // Load Chart.js Asset -> LazyLoad
            await loadJS("/web/static/lib/Chart/Chart.js");
        });

        onMounted(() => {
            const ctx = this.canvaRef.el.getContext("2d");

            this.chart = new Chart(ctx, {
                type: "pie",
                data: {
                    labels: this.props.labels,
                    datasets: [{ data: this.props.values }],
                },
                options: {
                    responseive: true,
                    plugins: {
                        title: this.props.title
                            ? { display: true, text: this.props.title }
                            : { display: false },
                    },
                },
            });
        });

        onWillUnmount(() => {
            if (this.chart) {
                this.chart.destroy();
                this.chart = null;
            }
        });
    };
}