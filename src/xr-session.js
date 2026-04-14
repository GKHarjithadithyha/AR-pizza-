export class XRSessionManager {
  constructor(onStartSession, onEndSession) {
    this.session = null;
    this.onStartSession = onStartSession;
    this.onEndSession = onEndSession;
  }

  async checkSupported() {
    if (!('xr' in navigator)) {
      return false;
    }

    try {
      return await navigator.xr.isSessionSupported('immersive-ar');
    } catch (error) {
      console.error('WebXR support check failed.', error);
      return false;
    }
  }

  async startSession(renderer) {
    if (this.session) return;

    if (!('xr' in navigator)) {
      throw new Error('WebXR API unavailable in this browser.');
    }

    try {
      this.session = await navigator.xr.requestSession('immersive-ar', {
        requiredFeatures: ['hit-test'],
        optionalFeatures: ['anchors', 'dom-overlay'],
        domOverlay: { root: document.body }
      });

      this.session.addEventListener('end', () => this.onSessionEnded());

      renderer.xr.setReferenceSpaceType('local');
      await renderer.xr.setSession(this.session);

      if (this.onStartSession) this.onStartSession(this.session);
      return this.session;
    } catch (error) {
      this.session = null;
      console.error('Failed to start AR session.', error);
      throw error;
    }
  }

  onSessionEnded() {
    this.session = null;
    if (this.onEndSession) this.onEndSession();
  }

  endSession() {
    if (this.session) {
      this.session.end();
    }
  }
}
