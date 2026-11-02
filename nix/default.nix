{ inputs, self, ... }:
{
  imports = [
    inputs.treefmt-nix.flakeModule
  ];
  systems = import inputs.systems;

  perSystem =
    {
      pkgs,
      config,
      system,
      ...
    }:
    {
      devShells.default = pkgs.callPackage ./shell.nix {
        treefmt = config.treefmt.build.wrapper;
      };
      checks = {
        inherit (config.packages) default;
      };
      packages = {
        default = pkgs.callPackage ./app.nix { };
        server = pkgs.callPackage ./server.nix {
          site = config.packages.default;
        };
        docker = pkgs.callPackage ./docker.nix {
          inherit (config.packages) server;
        };
      };
      legacyPackages.docker-manifest = inputs.flocken.legacyPackages.${system}.mkDockerManifest {
        github = {
          enable = true;
          token = "$GH_TOKEN";
        };
        imageStreams = with self.packages; [ x86_64-linux.docker ];
      };
      treefmt = {
        projectRootFile = "flake.nix";
        programs = {
          nixfmt.enable = true;
          oxfmt.enable = true;
        };
      };
    };
}
