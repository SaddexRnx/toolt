/* Decodes the first audio track of in.* to a 16-bit WAV. Build: see tools/xhe-aac/README.md */
#include <stdio.h>
#include <string.h>
#include <libavformat/avformat.h>
#include <libavcodec/avcodec.h>
#include <libswresample/swresample.h>
static void le(FILE*f,unsigned v,int n){while(n--){fputc(v&255,f);v>>=8;}}
static void hdr(FILE*f,int ch,int sr,unsigned len){
  fwrite("RIFF",1,4,f);le(f,36+len,4);fwrite("WAVEfmt ",1,8,f);le(f,16,4);le(f,1,2);le(f,ch,2);le(f,sr,4);le(f,sr*ch*2,4);le(f,ch*2,2);le(f,16,2);fwrite("data",1,4,f);le(f,len,4);}
/* returns samples decoded per channel, or a negative number on failure */
int decode_to_wav(const char*in,const char*out){
  AVFormatContext*fc=0;AVCodecContext*cc=0;SwrContext*sw=0;const AVCodec*c;AVPacket*p=av_packet_alloc();AVFrame*fr=av_frame_alloc();
  FILE*o=0;int s,ch=0,sr=0,total=0,r;static uint8_t buf[1<<19];
  av_log_set_level(AV_LOG_ERROR);
  if((r=avformat_open_input(&fc,in,0,0))<0)return r;
  avformat_find_stream_info(fc,0);
  if((s=av_find_best_stream(fc,AVMEDIA_TYPE_AUDIO,-1,-1,&c,0))<0)return s;
  cc=avcodec_alloc_context3(c);avcodec_parameters_to_context(cc,fc->streams[s]->codecpar);
  if((r=avcodec_open2(cc,c,0))<0)return r;
  if(!(o=fopen(out,"wb")))return -1;
  for(int eof=0;!eof;){
    if(av_read_frame(fc,p)<0){eof=1;avcodec_send_packet(cc,0);}
    else{if(p->stream_index==s)avcodec_send_packet(cc,p);av_packet_unref(p);}
    while(avcodec_receive_frame(cc,fr)>=0){
      if(!sw){AVChannelLayout ol;ch=fr->ch_layout.nb_channels>1?2:1;sr=fr->sample_rate;av_channel_layout_default(&ol,ch);
        if(swr_alloc_set_opts2(&sw,&ol,AV_SAMPLE_FMT_S16,sr,&fr->ch_layout,fr->format,sr,0,0)<0||swr_init(sw)<0)return -2;hdr(o,ch,sr,0);}
      uint8_t*b=buf;int n=swr_convert(sw,&b,sizeof(buf)/4,(const uint8_t**)fr->extended_data,fr->nb_samples);
      if(n>0){fwrite(buf,ch*2,n,o);total+=n;}
      av_frame_unref(fr);
    }
  }
  if(sw){fseek(o,0,SEEK_SET);hdr(o,ch,sr,(unsigned)total*ch*2);}
  fclose(o);swr_free(&sw);avcodec_free_context(&cc);avformat_close_input(&fc);av_frame_free(&fr);av_packet_free(&p);
  return total?total:-3;
}
