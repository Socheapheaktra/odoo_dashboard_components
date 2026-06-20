import {
    Component,
    useRef,
    onWillStart,
    onMounted,
    onWillUnmount,
    onWillUpdateProps,
} from "@odoo/owl";
import { loadJS } from "@web/core/assets";

export class BarChart extends Component {
    static template = "odoo_dashboard_components.BarChart";
    static props = {
        title: { type: String, optional: true },
        slots: { type: Object, optional: true },
        labels: { type: Array },
        values: { type: Array },
    };

    setup() {
        this.canvaRef = useRef("canvas");
        this.chart = null;

        onWillStart(async () => {
            // Load Chart.js Asset -> LazyLoad
            await loadJS("/web/static/lib/Chart/Chart.js");
        });

        onMounted(() => {
            this._renderChart();
        });

        onWillUpdateProps(() => {
            this._updateChart();
        });

        onWillUnmount(() => {
            this.chart?.destroy();
        });
    };

    _renderChart() {
        const ctx = this.canvaRef.el.getContext("2d");

        this.chart = new Chart(ctx, {
            type: "bar",
            data: {
                labels: this.props.labels,
                datasets: [
                    {
                        data: this.props.values,
                        label: 'Expected Revenue',
                    },
                ],
            },
            options: {
                indexAxis: 'y',
                scales: {
                    y: {
                        stacked: true,
                    },
                    x: {
                        stacked: true,
                    },
                },
                responsive: true,
                plugins: {
                    title: this.props.title
                        ? { display: true, text: this.props.title }
                        : { display: false },
                },
            },
        });
    };

    _updateChart() {
        if (!this.chart) return;

        this.chart.data.labels = this.props.labels;
        this.chart.data.datasets = this.props.values;
        this.chart.update();
    };
}