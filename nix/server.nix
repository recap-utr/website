{
  site,
  caddy,
  writeText,
  writeShellApplication,
  lib,
  port ? 8080,
}:
let
  caddyfile = writeText "Caddyfile" ''
    {
      admin off
      auto_https off
      persist_config off
    }
    :${toString port} {
      root * ${site}
      encode
      header /assets/* Cache-Control "public, max-age=31536000, immutable"
      file_server
      handle_errors 404 {
        rewrite * /404.html
        file_server
      }
    }
  '';
in
writeShellApplication {
  name = "server";
  text = ''
    exec ${lib.getExe caddy} run --config ${caddyfile} --adapter caddyfile
  '';
  passthru = { inherit port; };
}
