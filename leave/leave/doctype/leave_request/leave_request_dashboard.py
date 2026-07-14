from frappe import _


def get_data():
	return {
		"fieldname": "leave_request",
		"transactions": [{"items": ["Attendance"]}],
		"reports": [{"label": _("Reports"), "items": ["Employee Leave Balance"]}],
	}
