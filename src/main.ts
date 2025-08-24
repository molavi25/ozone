import {
  Viewer,
  DefaultViewerParams,
  SpeckleLoader,
  UrlHelper,
} from '@speckle/viewer';
import { CameraController } from '@speckle/viewer';
import { ExtendedSelection } from './ExtendedSelection';

async function main() {
  /** Get the HTML container */
  const container = document.getElementById('renderer') as HTMLElement;

  /** Configure the viewer params */
  const params = DefaultViewerParams;
  params.showStats = false;
  params.verbose = true;

  /** Create Viewer instance */
  const viewer = new Viewer(container, params);
  /** Initialise the viewer */
  await viewer.init();

  /** Add the stock camera controller extension */
  viewer.createExtension(CameraController);
  /** Add our extended selection extension */
  const extendedSelection = viewer.createExtension(ExtendedSelection);
  /** Init our extension */
  extendedSelection.init();
  /** Create a loader for the speckle stream */
  const projectUrl: string = prompt("Enter speckle project URL") || "https://dev.geovision.cloud/projects/7bd307046f/models/bff8c9bbf6"
  const urls = await UrlHelper.getResourceUrls(projectUrl);
  for (const url of urls) {
    const loader = new SpeckleLoader(viewer.getWorldTree(), url, '');
    /** Load the speckle data */
    await viewer.loadObject(loader, true);
  }
}

main();
