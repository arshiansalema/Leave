// Copyright (c) 2015, Frappe Technologies Pvt. Ltd. and Contributors
// License: GNU General Public License v3. See license.txt

frappe.views.calendar["Leave Request"] = {
	field_map: {
		start: "from_date",
		end: "to_date",
		id: "name",
		title: "title",
		docstatus: 1,
		color: "color",
	},
	options: {
		header: {
			left: "prev,next today",
			center: "title",
			right: "month",
		},
	},
	get_events_method: "hrms.hr.doctype.leave_request.leave_request.get_events",
};
