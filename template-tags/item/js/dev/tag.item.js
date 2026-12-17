if ( !!window.SLB && SLB.has_child('View.extend_template_tag_handler') ) {(function() {
SLB.View.extend_template_tag_handler('item', {
	/**
	 * Render Item tag
	 * @param obj item Content Item
	 * @param obj tag Tag instance
	 * @param obj dfr Promise to be resolved when tag is rendered
	 */
	render: function(item, tag, dfr) {
		var tag_prop = tag.get_prop();
		// Build method name
		var m = 'get_' + tag_prop;
		var ret = '';
		// Use predefined method.
		if ( this.util.is_method(item, m) ) {
			ret = item[m]();
		}
		// Fallback: Retrieve item attribute value directly.
		else {
			ret = item.get_attribute(tag_prop, '');
			// Allow HTML for specified attributes.
			var html_allowed = [
				"description",
			];
			if ( html_allowed.includes(tag_prop) ) {
				ret = this.util.format_allow_html(ret);
			}
		}
		// Handle response
		if ( this.util.is_promise(ret) ) {
			ret.done(function(output) {
				dfr.resolve(output);
			});
		} else {
			dfr.resolve(ret);
		}
		return dfr.promise();
	}
});
})();
}
