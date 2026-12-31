import os,ssl,sys
if any('edge_tts' in a for a in getattr(sys,'orig_argv',[])):
    import edge_tts,edge_tts.communicate as c
    c._SSL_CTX=ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
    B=edge_tts.Communicate
    edge_tts.Communicate=lambda *a,**k:B(*a,**{'proxy':os.environ['HTTPS_PROXY'],**k})
