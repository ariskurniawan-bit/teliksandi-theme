# ==============================================================================
# Teliksandi Theme (EPM: teliksandi_theme) Configuration - v2.0.5
# Dual-Surface Architecture:
#   - Frontend (Public): Preserves UNSOED Deep Navy + Gold + Self-Hosted Font
#   - Backend (/cgi/users/* & ?ts_ws=1): Consistent Hybrid Deep Navy Sidebar
# Designed for EPrints 3.3.x - Non-destructive & 100% Reversible
# ==============================================================================

$c->{teliksandi_theme} = {
	# Master toggle (set to 0 to pause theme injection without uninstalling)
	enabled                => 1,
	version                => "2.0.5",

	# UNSOED Deep Navy + Gold Palette
	primary                => "#071e3d",
	primary_mid            => "#0b2e59",
	primary_hover          => "#13447e",
	primary_soft           => "#eef4fb",
	accent                 => "#f5b800",
	accent_hover           => "#dfa600",
	accent_soft            => "#fef9e7",
	bg                     => "#f4f7fa",
	surface                => "#ffffff",
	surface_muted          => "#f8fafc",
	ink                    => "#1e293b",
	muted                  => "#64748b",
	border                 => "#e2e8f0",
	border_strong          => "#cbd5e1",

	# Offline typography & dual-surface options
	disable_external_fonts => 1,
	enable_workspace_mode  => 1,
	add_subject_map_nav    => 1,
};

# Ensure EPM Screen controller is enabled
$c->{plugins}->{"Screen::EPMC::TeliksandiTheme"}->{params}->{disable} = 0;

# Inject user identity meta, CSS vars, stylesheet, and App-Shell JS on dynamic pages
$c->add_trigger( EPrints::Const::EP_TRIGGER_DYNAMIC_TEMPLATE, sub {
	my( %args ) = @_;

	my $repo = $args{repository};
	my $pins = $args{pins};
	return EP_TRIGGER_OK unless defined $repo && ref($pins) eq 'HASH';

	my $cfg = $repo->config( "teliksandi_theme" ) || {};
	return EP_TRIGGER_OK unless $cfg->{enabled};

	eval {
		my $sanitize_hex = sub {
			my( $val, $fallback ) = @_;
			return $fallback unless defined $val && $val =~ /^#[0-9a-fA-F]{3,8}$/;
			return $val;
		};

		my $ver = $cfg->{version} || "2.0.5";
		$ver =~ s/[^0-9A-Za-z._-]//g;
		my $rel_path = $repo->config( "rel_path" ) || "";
		$rel_path =~ s{/*$}{};

		my %vars = (
			"--ts-primary"       => $sanitize_hex->( $cfg->{primary},       "#071e3d" ),
			"--ts-primary-mid"   => $sanitize_hex->( $cfg->{primary_mid},   "#0b2e59" ),
			"--ts-primary-hover" => $sanitize_hex->( $cfg->{primary_hover}, "#13447e" ),
			"--ts-primary-soft"  => $sanitize_hex->( $cfg->{primary_soft},  "#eef4fb" ),
			"--ts-accent"        => $sanitize_hex->( $cfg->{accent},        "#f5b800" ),
			"--ts-accent-hover"  => $sanitize_hex->( $cfg->{accent_hover},  "#dfa600" ),
			"--ts-accent-soft"   => $sanitize_hex->( $cfg->{accent_soft},   "#fef9e7" ),
			"--ts-bg"            => $sanitize_hex->( $cfg->{bg},            "#f4f7fa" ),
			"--ts-surface"       => $sanitize_hex->( $cfg->{surface},       "#ffffff" ),
			"--ts-surface-muted" => $sanitize_hex->( $cfg->{surface_muted}, "#f8fafc" ),
			"--ts-ink"           => $sanitize_hex->( $cfg->{ink},           "#1e293b" ),
			"--ts-muted"         => $sanitize_hex->( $cfg->{muted},         "#64748b" ),
			"--ts-border"        => $sanitize_hex->( $cfg->{border},        "#e2e8f0" ),
			"--ts-border-strong" => $sanitize_hex->( $cfg->{border_strong}, "#cbd5e1" ),
		);

		my $css_vars = join( " ", map { "$_:$vars{$_};" } sort keys %vars );
		my $inline_css = "html.ts-theme-active{$css_vars}";
		my $theme_href = "$rel_path/style/teliksandi_theme.css?v=$ver";
		my $app_js_href = "$rel_path/javascript/teliksandi_theme_app.js?v=$ver";

		my $head = $repo->make_doc_fragment;

		# Consistent authenticated user role & display name for App-Shell sidebar
		my $user = eval { $repo->current_user };
		if( defined $user )
		{
			my $utype = $user->get_value( "usertype" ) || "user";
			$utype =~ s/[^a-zA-Z0-9_-]//g;
			my $uname = $user->get_value( "username" ) || "";
			if( $user->is_set( "name" ) )
			{
				my $desc = eval { EPrints::Utils::tree_to_utf8( $user->render_description ) };
				$uname = $desc if defined $desc && length $desc;
			}
			$uname =~ s/\s+/ /g;
			$uname =~ s/^\s+|\s+$//g;
			$head->appendChild( $repo->make_element( "meta", name => "ts-user-type", content => $utype ) );
			$head->appendChild( $repo->make_element( "meta", name => "ts-user-name", content => $uname ) ) if length $uname;
		}

		my $style_el = $repo->make_element( "style",
			id   => "teliksandi-theme-vars",
			type => "text/css",
		);
		$style_el->appendChild( $repo->make_text( $inline_css ) );

		my $theme_link = $repo->make_element( "link",
			id   => "teliksandi-theme-css",
			rel  => "stylesheet",
			type => "text/css",
			href => $theme_href,
		);

		$head->appendChild( $style_el );
		$head->appendChild( $theme_link );
		$head->appendChild( $repo->make_javascript( undef,
			id  => "teliksandi-theme-app-js",
			src => $app_js_href,
		) );

		if( defined $pins->{'utf-8.head'} )
		{
			$pins->{'utf-8.head'} .= $repo->xhtml->to_xhtml( $head );
		}

		if( defined $pins->{head} )
		{
			$pins->{head}->appendChild( $head );
		}
		else
		{
			$pins->{head} = $head;
		}
	};

	return EP_TRIGGER_OK;
} );
