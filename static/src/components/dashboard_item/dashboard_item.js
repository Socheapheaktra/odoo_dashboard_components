/** @odoo-module **/
import {Component} from "@odoo/owl";

export class DashboardItem extends Component {
    static template = "odoo_dashboard_components.DashboardItem";
    static props = {
        size: { type: Number, optional: true },
        slots: { type: Object, optional: true },
    };

    get widthStyle() {
        const size = this.props.size ?? 1;
        return `width: ${18 * size}rem`;
    }
}