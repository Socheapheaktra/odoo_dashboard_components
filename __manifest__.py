{
    'name': 'Learning Dashboard',
    'version': '0.0.1',
    'summary': 'My Custom Module for Learning Odoo Owl Dashboard',
    'description': '''
    Goals:
        [ ] Activity KPI Report
        [ ] Individual Salesperson Dashboard
        [ ] Marketing Report
        [ ] MQL & SQL
        [ ] Opportunity & Revenue Report
        [ ] Sale Cycle & Conversion Report
    ''',
    'category': 'Web',
    'author': 'Doung Socheapheaktra',
    'license': 'Other proprietary',
    'depends': ['web', 'crm'],
    'data': [
        'views/dashboard_action.xml',
        'views/menus.xml',
    ],
    'assets': {
        'web.assets_backend': [
            "odoo_dashboard_components/static/src/**/*.xml",
            "odoo_dashboard_components/static/src/components/**/*.js",
            "odoo_dashboard_components/static/src/services/crm_dashboard_service.js",
            "odoo_dashboard_components/static/src/services/crm_statistics_service.js",
            "odoo_dashboard_components/static/src/dashboard.xml",
            "odoo_dashboard_components/static/src/dashboard.js",
            "odoo_dashboard_components/static/src/dashboard_action.js",
            "odoo_dashboard_components/static/src/**/*.scss"
        ]
    },
    'installable': True,
    'auto_install': False,
}
